import { Children } from "react";
import "./projectmovies/Index.css";

export function Button({ children, onClick, type, className }) {
  return (
    <button onClick={onClick} type={type} className={className} > {children} </button>
  );
}