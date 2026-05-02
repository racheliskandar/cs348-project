import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import RecipeTable from "./components/RecipeTable";
import IngredientTable from "./components/IngredientTable";
import RecipeIngredientsTable from "./components/RecipeIngredientsTable";

function App() {
  const [tab, setTab] = useState("recipes");
  return (
    <>
          <h1>Recipes :3</h1>
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
            <button onClick={() => setTab("recipes")}>Recipes</button>
            <button onClick={() => setTab("ingredients")}>Ingredients</button>
            <button onClick={() => setTab("recipe_ingredients")}>Recipe Details</button>
          </div>
          {tab === "recipes" && <RecipeTable />}
          {tab === "ingredients" && <IngredientTable />}
          {tab === "recipe_ingredients" && <RecipeIngredientsTable />}

            {

              
              //<RecipeTable></RecipeTable>

            /*
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>

      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
              */}
    </>
  )
}

export default App
