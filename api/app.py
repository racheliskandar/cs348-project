from flask import Flask, request, redirect, jsonify
from flask.templating import render_template
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import func

app = Flask(__name__)
app.debug = True

# adding configuration for using a sqlite database
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///site.db'

# Creating an SQLAlchemy instance
db = SQLAlchemy(app)

# Models
    
class Recipe(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(20), unique=False, nullable=False)
    time = db.Column(db.Integer, unique=False, nullable=False, index=True)
    instructions = db.Column(db.String(200), unique=False, nullable=False)


    def __repr__(self):
        return f"Name : {self.name}, Time: {self.time}"
    
class Ingredient(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(20), unique=True, nullable=False)
    sub = db.Column(db.Integer, unique=False, nullable=True)


    def __repr__(self):
        return f"Name : {self.name}"

class RecipeIngredient(db.Model):
    recipe_id = db.Column(
        db.Integer,
        db.ForeignKey('recipe.id'),
        primary_key=True
    )

    ingredient_id = db.Column(
        db.Integer,
        db.ForeignKey('ingredient.id'),
        primary_key=True
    )

    amount = db.Column(db.String(20), nullable=False)

    __table_args__ = (
        db.Index('ix_recipeingredient_ingredient_id', 'ingredient_id'),
    )   

# function to render index page
@app.route('/')
def index():
    recipes = Recipe.query.all()
    return render_template('index.html', recipes=recipes)

@app.route('/add_data')
def add_data():
    return render_template('add_recipe.html')

# function to add recipes
@app.route('/add', methods=["POST"])
def recipe():
    name = request.form.get("name")
    time = request.form.get("time")
    instructions = request.form.get("instructions")

    if name != '' and instructions != '' and time is not None:
        r = Recipe(name=name, time=time, instructions=instructions)
        db.session.add(r)
        db.session.commit()
        return redirect('/')
    else:
        return redirect('/')

@app.route('/delete/<int:id>')
def erase(id): 
    data = Recipe.query.get(id)
    db.session.delete(data)
    db.session.commit()
    return redirect('/')

@app.route('/api/recipes', methods=["POST"])
def add_recipe():
    data = request.get_json()

    recipe = Recipe(
        name=data.get("name"),
        time=data.get("time"),
        instructions=data.get("instructions")
    )

    db.session.add(recipe)
    db.session.commit()

    return jsonify({"success": True})

@app.route('/api/recipes', methods=["GET"])
def get_recipes():
    #recipes = Recipe.query.all()
    min_time = request.args.get("minTime", type=int)
    max_time = request.args.get("maxTime", type=int)
    ingredients = request.args.get("ingredients")

    query = Recipe.query
    if min_time is not None:
        query = query.filter(Recipe.time >= min_time)

    if max_time is not None:
        query = query.filter(Recipe.time <= max_time)

    if ingredients:
        ingredient_ids = [int(x) for x in ingredients.split(",")]
        query = (
            query
            .join(RecipeIngredient)
            .filter(RecipeIngredient.ingredient_id.in_(ingredient_ids))
            .group_by(Recipe.id)
            .having(func.count(RecipeIngredient.ingredient_id.distinct()) == len(ingredient_ids))
        )
    
    recipes = query.all()

    return jsonify([
        {
            "id": r.id,
            "name": r.name,
            "time": r.time,
            "instructions": r.instructions
        }
        for r in recipes
    ])

@app.route('/api/recipes/<int:id>', methods=["DELETE"])
def delete_recipe(id):
    recipe = Recipe.query.get(id)

    if recipe:
        db.session.delete(recipe)
        db.session.commit()

    return jsonify({"success": True})

@app.route('/api/recipes/<int:id>', methods=["PUT"])
def update_recipe(id):
    recipe = Recipe.query.get(id)
    data = request.get_json()

    if recipe:
        recipe.name=data.get("name")
        recipe.time=data.get("time")
        recipe.instructions=data.get("instructions")

        db.session.commit()

    return jsonify({"success": True})

@app.route('/api/ingredients', methods=["POST"])
def add_ingredient():
    data = request.get_json()

    ingredient = Ingredient(
        name=data.get("name"),
        sub=data.get("sub"),
    )

    db.session.add(ingredient)
    db.session.commit()

    return jsonify({"success": True})

@app.route('/api/ingredients', methods=["GET"])
def get_ingredients():
    ingredients = Ingredient.query.all()

    return jsonify([
        {
            "id": i.id,
            "name": i.name,
            "sub": i.sub,
        }
        for i in ingredients
    ])

@app.route('/api/ingredients/<int:id>', methods=["DELETE"])
def delete_ingredient(id):
    ingredient = Ingredient.query.get(id)

    if ingredient:
        db.session.delete(ingredient)
        db.session.commit()

    return jsonify({"success": True})

@app.route('/api/recipe_ingredients', methods=["POST"])
def add_recipe_ingredient():
    data = request.get_json()

    recipe_ingredient = RecipeIngredient(
        recipe_id=data.get("recipe_id"),
        ingredient_id=data.get("ingredient_id"),
        amount=data.get("amount")
    )

    db.session.add(recipe_ingredient)
    db.session.commit()

    return jsonify({"success": True})

@app.route('/api/recipe_ingredients', methods=["GET"])
def get_recipe_ingredients():
    recipe_ingredients = RecipeIngredient.query.all()

    return jsonify([
        {
            "recipe_id": i.recipe_id,
            "ingredient_id": i.ingredient_id,
            "amount": i.amount,
        }
        for i in recipe_ingredients
    ])

@app.route('/api/recipe_ingredients/<int:recipe_id>/<int:ingredient_id>', methods=["DELETE"])
def delete_recipe_ingredient(recipe_id, ingredient_id):

    recipe_ingredient = RecipeIngredient.query.filter_by(
        recipe_id=recipe_id,
        ingredient_id=ingredient_id
    ).first()

    if recipe_ingredient:
        db.session.delete(recipe_ingredient)
        db.session.commit()

    return jsonify({"success": True})

if __name__ == '__main__':
    with app.app_context():  # Needed for DB operations outside a request
        db.create_all()      # Creates the database and tables
    app.run(debug=True)