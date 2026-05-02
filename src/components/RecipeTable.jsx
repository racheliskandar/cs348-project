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
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

function createData(
  id,
  name,
) {
  return { id, name };
}

function RecipeTable() {
  const [rows, setRows] = useState([]);
  const [filteredRows, setFilteredRows] = useState([]);
  const [form, setForm] = useState({
    name: "",
    time: "",
    instructions: "",
  });

  const [updateForm, setUpdateForm] = useState({
    name: "",
    time: "",
    instructions: "",
  });
  const [selectedId, setSelectedId] = useState("");

  const [minTime, setMinTime] = useState("");
  const [appliedMin, setAppliedMin] = useState("");
  const [appliedMax, setAppliedMax] = useState("");
  const [appliedIngredients, setAppliedIngredients] = useState([]);
  const [maxTime, setMaxTime] = useState("");
  const [filter, setFilter] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [recipeIngredients, setRecipeIngredients] = useState([]);

  const getIngredientIdsForRecipe = (recipeId) => {
    return recipeIngredients
      .filter(rpi => rpi.recipe_id === recipeId)
      .map(rpi => rpi.ingredient_id);
  };

  /*
  const filteredRows = rows.filter((r) => {
    const time = Number(r.time);
    //filter by time
    if (appliedMin && time < Number(appliedMin)) return false;
    if (appliedMax && time > Number(appliedMax)) return false;
    
    //filter by ingredients
    if (appliedIngredients.length > 0) {
      const recipeIngredientIds = getIngredientIdsForRecipe(r.id);
  
      const hasAll = appliedIngredients.every(id =>
        recipeIngredientIds.includes(id)
      );
  
      if (!hasAll) return false;
    }
    return true;
  });
  */

  const loadRecipes = () => {
    fetch('/api/recipes')
      .then(res => res.json())
      .then(data => setRows(data));
  };

  const loadFilteredRecipes = (min, max, ingredientsList) => {
    const params = new URLSearchParams();
  
    if (min) params.append("minTime", min);
    if (max) params.append("maxTime", max);
  
    if (ingredientsList && ingredientsList.length > 0) {
      params.append("ingredients", ingredientsList.join(","));
    }
  
    fetch(`/api/recipes?${params.toString()}`)
      .then(res => res.json())
      .then(data => setFilteredRows(data));
  };

  /*

  const loadRecipes = () => {
    const params = new URLSearchParams();
  
    if (appliedMin) params.append("minTime", appliedMin);
    if (appliedMax) params.append("maxTime", appliedMax);
  
    if (appliedIngredients.length > 0) {
      params.append("ingredients", appliedIngredients.join(","));
    }
  
    fetch(`/api/recipes?${params.toString()}`)
      .then(res => res.json())
      .then(data => setRows(data));
  };
  */

  const loadIngredients = () => {
    fetch('/api/ingredients')
      .then(res => res.json())
      .then(data => setIngredients(data));
  };

  const loadRecipeIngredients = () => {
    fetch('/api/recipe_ingredients')
      .then(res => res.json())
      .then(data => setRecipeIngredients(data));
  };

  useEffect(() => {
    loadRecipes();
    loadIngredients();
    loadRecipeIngredients();
  }, []);

  const addRecipe = () => {
    fetch('/api/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })
    .then(() => {
      loadRecipes(); //refresh table
      setForm({ name: "", time: "", instructions: "" });
    });
  };

  const deleteRecipe = (id) => {
    fetch(`/api/recipes/${id}`, {
      method: "DELETE"
    }).then(() => {
      loadRecipes();
    });
  };

  const updateRecipe = () => {
    fetch(`/api/recipes/${selectedId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateForm)
    })
    .then(() => {
      loadRecipes(); //refresh table
      setUpdateForm({ name: "", time: "", instructions: "" });
      setSelectedId("");
    });
  };

  /*
  const filterRecipes = () => {
    setAppliedMin(minTime);
    setAppliedMax(maxTime);
    loadRecipes();
    setAppliedIngredients(selectedIngredients);
  }
  */

  const filterRecipes = () => {
    loadFilteredRecipes(minTime, maxTime, selectedIngredients);
  };

  const avgTime =
  filteredRows.length > 0
    ? Math.round(
        filteredRows.reduce((sum, r) => sum + Number(r.time), 0) /
        filteredRows.length
      )
    : 0;

  return (
    <>
      <div style={{ marginBottom: "20px", display: "flex", justifyContent: "flex-end" }}>
        <input
          placeholder="Recipe Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Time (mins)"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />

        <input
          placeholder="Instructions"
          value={form.instructions}
          onChange={(e) =>
            setForm({ ...form, instructions: e.target.value })
          }
        />
        <button onClick={addRecipe}>Add Recipe</button>
      </div>
      
      <div style={{ marginBottom: "20px", display: "flex", justifyContent: "flex-end" }}>
      <select
        value={selectedId}
        onChange={(e) => {
        const id = e.target.value;
        setSelectedId(id);

          const selected = rows.find(r => r.id == id);
          if (selected) {
            setUpdateForm({
              name: selected.name,
              time: selected.time,
              instructions: selected.instructions
            });
          }
        }}
      >
      <option value="">Select Recipe</option>
      {rows.map((row) => (
        <option key={row.id} value={row.id}>
          {row.name}
        </option>
      ))}
    </select>
    <input
        placeholder="Recipe Name"
        value={updateForm.name}
        onChange={(e) => setUpdateForm({ ...updateForm, name: e.target.value })}
      />

      <input
        placeholder="Time"
        value={updateForm.time}
        onChange={(e) => setUpdateForm({ ...updateForm, time: e.target.value })}
      />

      <input
        placeholder="Instructions"
        value={updateForm.instructions}
        onChange={(e) =>
          setUpdateForm({ ...updateForm, instructions: e.target.value })
        }
      />
      <button onClick={updateRecipe}>Update Recipe</button>
      </div>
      <div style={{ marginBottom: "20px", display: "flex", justifyContent: "flex-end" }}>
            {
              
        <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>id</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Time</TableCell>
              <TableCell align="right">Instructions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.name}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {row.id}
                </TableCell>
                <TableCell align="right">{row.name}</TableCell>
                <TableCell align="right">{row.time}</TableCell>
                <TableCell align="right">{row.instructions}</TableCell>
                <TableCell align="right">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => deleteRecipe(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </TableContainer>}
        </div>


        <input
        placeholder="Min time"
        value={minTime}
        onChange={(e) => setMinTime(e.target.value)}
      />

      <input
        placeholder="Max time"
        value={maxTime}
        onChange={(e) => setMaxTime(e.target.value)}
      />
      <Autocomplete
        multiple
        options={ingredients}
        style={{backgroundColor:"white"}}
        getOptionLabel={(option) => option.name}
        value={ingredients.filter(i => selectedIngredients.includes(i.id))}
        onChange={(event, newValue) => {
          setSelectedIngredients(newValue.map(v => v.id));
        }}
        renderInput={(params) => (
          <TextField {...params} label="Ingredients" placeholder="Select ingredients" />
        )}
      />
      <button onClick={filterRecipes}>Filter recipes</button>
      {
              
              <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>id</TableCell>
                    <TableCell align="right">Name</TableCell>
                    <TableCell align="right">Time</TableCell>
                    <TableCell align="right">Instructions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredRows.map((row) => (
                    <TableRow
                      key={row.name}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.id}
                      </TableCell>
                      <TableCell align="right">{row.name}</TableCell>
                      <TableCell align="right">{row.time}</TableCell>
                      <TableCell align="right">{row.instructions}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              </TableContainer>
                  
                  }
                       <p>Recipes matching specifications: {filteredRows.length}, Avg time: {avgTime}</p>
    </>
    
  )
}

export default RecipeTable
