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


function IngredientTable() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({
    name: "",
    sub: "",
  });

  const [selectedId, setSelectedId] = useState("");

  const loadIngredients = () => {
    fetch('/api/ingredients')
      .then(res => res.json())
      .then(data => setRows(data));
  };

  useEffect(() => {
    loadIngredients();
  }, []);

  const addIngredient = () => {
    fetch('/api/ingredients', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form)
    })
    .then(() => {
      loadIngredients(); //refresh table
      setForm({ name: "", sub: "" });
    });
  };

  const deleteIngredient = (id) => {
    fetch(`/api/ingredients/${id}`, {
      method: "DELETE"
    }).then(() => {
      loadIngredients();
    });
  };

  return (
    <>
      <div style={{ marginBottom: "20px", display: "flex", justifyContent: "flex-end" }}>
        <input
          placeholder="Ingredient Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <select
        value={form.sub}
        onChange={(e) =>
            setForm({ ...form, sub: e.target.value })
        }
        >
        <option value="">Select Substitute</option>
        {rows.map((row) => (
            <option key={row.id} value={row.id}>
            {row.name}
            </option>
        ))}
        </select>
        <button onClick={addIngredient}>Add Ingredient</button>
      </div>
      
      <div style={{ marginBottom: "20px" }}>
      </div>
            {
              
        <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>id</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Substitute</TableCell>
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
                <TableCell align="right">
                {
                    rows.find(r => r.id === row.sub)?.name || "None"
                }
                </TableCell>
                <TableCell align="right">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => deleteIngredient(row.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </TableContainer>}
    </>
    
  )

  
}

export default IngredientTable
