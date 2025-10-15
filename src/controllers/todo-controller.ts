import { Request, Response } from "express";
import { Todo } from "../models/todo";

export const all = async (req: Request, res: Response) => {
  const list = await Todo.findAll();
  res.json({ list });
}

export const add = (req: Request, res: Response) => {
  
}

export const update = (req: Request, res: Response) => {
  const id = req.params.id;
  const done = req.body.done;
}

export const remove = (req: Request, res: Response) => {
  const id = req.params.id;
}