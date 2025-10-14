import { Request, Response } from "express";
import { Todo } from "../models/todo";

export const all = (req: Request, res: Response) => {
  const todos = Todo.getAll();
  res.json({ todos });
}

export const add = (req: Request, res: Response) => {

}

export const update = (req: Request, res: Response) => {
  const id = req.params.id;
  const done = req.body.done;
}

export const remove = (req: Request, res: Response) => {
  const id = req.params.id;
  Todo.remove(id);
}