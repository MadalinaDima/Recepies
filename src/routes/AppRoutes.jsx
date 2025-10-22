import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import RecipeDetalies from "../pages/RecipeDetalies";
import Contact from "../pages/Contact";
import AddRecipe from "../pages/AddRecipe";
import Login from "../pages/Login";
import React from "react";
import RecipeCard from "../components/ReciepeCard";
import Beef from "../services/Beef";
import Chicken from "../services/Chicken";
import Dessert from "../services/Dessert";
import Lamb from "../services/Lamb";
import Miscellaneous from "../services/Miscellaneous";
import Pasta from "../services/Pasta";
import Pork from "../services/Pork";
import Seafood from "../services/Seafood";
import Side from "../services/Side";
import Starter from "../services/Starter";
import Vegan from "../services/Vegan";
import Vegetarian from "../services/Vegetarian";
import Breakfast from "../services/Breakfast";
import Goat from "../services/Goat";
import RecipeView from "../pages/RecipeView";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/recipes" element={<RecipeDetalies />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="addrecipe" element={<AddRecipe />} />
    <Route path="/login" element={<Login />} />
    <Route path="/" element={<RecipeCard />} />
    <Route path="/beef" element={<Beef />} />
    <Route path="/chicken" element={<Chicken />} />
    <Route path="/dessert" element={<Dessert />} />
    <Route path="/lamb" element={<Lamb />} />
    <Route path="/miscellaneous" element={<Miscellaneous />} />
    <Route path="/pasta" element={<Pasta />} />
    <Route path="/pork" element={<Pork />} />
    <Route path="/seafood" element={<Seafood />} />
    <Route path="/side" element={<Side />} />
    <Route path="/starter" element={<Starter />} />
    <Route path="/vegan" element={<Vegan />} />
    <Route path="/vegetarian" element={<Vegetarian />} />
    <Route path="/breakfast" element={<Breakfast />} />
    <Route path="/goat" element={<Goat />} />
    <Route path="/details/:id" element={<RecipeView />} />
  </Routes>
);

export default AppRoutes;
