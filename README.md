# Project overview

Recipe database - add your favorite recipes, then filter by ingredients and time to see which ones you can make with things you currently have!

# Future development

Add ability to add recipes w/ ingredients via url to existing recipe instead of manually


# AI usage

ChatGPT was used to help write small sections of code and assist in debugging as described below:

I had api endpoints set up in the backend following (https://www.geeksforgeeks.org/python/connect-flask-to-a-database-with-flask-sqlalchemy/) but I wasn't sure how to connect it to the frontend to allow users to add things through the UI so I asked ChatGPT how to do so. It generated a small snippet of code for useState and useEffect for forms which I then checked the documentation for to make sure I understood. I also needed a function to fetch content which I also verified through the documentation (https://reactnative.dev/docs/network). I also tested the code with different queries to ensure it was working properly.

I also asked it for help making a dropdown to which it generated a short code snippet with a select component which I read through and confirmed by checking the documentation and looking up anything I didn't understand such as the find method. I also tested the UI itself to make sure it was correct.

I asked it to debug when I was having issues with fields filling in with the same input as other fields to which it told me that it was because the state key was the same. This was pretty self-explanatory to me and I fixed this and tested the UI after.

I asked for help with filtering by ingredient in the backend where it provided a query which I verified
with my own SQL knowledge by going through line by line to make sure it made sense to me and by testing it with the filter.



# Below is existing readme

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
