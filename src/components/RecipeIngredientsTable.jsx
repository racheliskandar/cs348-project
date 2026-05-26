import { useState, useEffect } from 'react'
//import './App.css'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';


function RecipeIngredientsTable() {
  const [rows, setRows] = useState([]);

  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [form, setForm] = useState({
    amount: "",
  });

  const [selectedId, setSelectedId] = useState("");

  const filteredRows = rows.filter((r) => {
    return r.recipe_id == selectedId;
  });

  //selected ingredient
  const [selectedIn, setSelectedIn] = useState("");

  const loadRecipes = () => {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(data => setRecipes(data));
  };

  const loadIngredients = () => {
    fetch('/api/ingredients')
      .then(res => res.json())
      .then(data => setIngredients(data));
  };

  const loadRecipeIngredients = () => {
    fetch('/api/recipe_ingredients')
      .then(res => res.json())
      .then(data => setRows(data));
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  useEffect(() => {
    loadIngredients();
  }, []);

  useEffect(() => {
    loadRecipeIngredients();
  }, []);

  const deleteIngredient = (recipeId, ingredientId) => {
    fetch(`/api/recipe_ingredients/${recipeId}/${ingredientId}`, {
      method: "DELETE"
    }).then(() => {
      loadRecipeIngredients();
    });
  };

  const addIngredient = () => {
    if (!selectedId || !selectedIn || !form.amount) return;
  
    fetch('/api/recipe_ingredients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        recipe_id: selectedId,
        ingredient_id: selectedIn,
        amount: form.amount
      })
    }).then(() => {
      loadRecipeIngredients();
      setForm({ amount: "" });
      setSelectedIn("");
    });
  };

  return (
    <>
      <div style={{ marginBottom: "20px" }}>
      <select
        value={selectedId}
        onChange={(e) => {
        const id = e.target.value;
        setSelectedId(id);
        }}
      >
      <option value="">Select Recipe</option>
      {recipes.map((row) => (
        <option key={row.id} value={row.id}>
          {row.name}
        </option>
      ))}
    </select>
    <select
        value={selectedIn}
        onChange={(e) => {
        const id = e.target.value;
        setSelectedIn(id);
        }}
      >
      {/* TODO : fix - able to select ingredient already in recipe */}
      <option value="">Select Ingredient</option>
      {ingredients.map((row) => (
        <option key={row.id} value={row.id}>
          {row.name}
        </option>
      ))}
    </select>
    <input
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />
      <button onClick={addIngredient}>Add ingredient</button>
      </div>
            {
              
        <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Ingredient</TableCell>
              <TableCell align="right">Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
  {filteredRows.map((row) => {
    const ingredient = ingredients.find(
      (i) => i.id == row.ingredient_id
    );

    return (
      <TableRow
        key={`${row.recipe_id}-${row.ingredient_id}`}
      >
        <TableCell>{ingredient?.name || "Loading..."}</TableCell>
        <TableCell align="right">{row.amount}</TableCell>
        <TableCell align="right">
          <Button
            variant="contained"
            color="primary"
            onClick={() =>
              deleteIngredient(row.recipe_id, row.ingredient_id)
            }
          >
            Delete
          </Button>
        </TableCell>
      </TableRow>
    );
  })}
</TableBody>
        </Table>
        </TableContainer>}
    </>
    
  )

  
}

export default RecipeIngredientsTable
