import express from 'express';
import { toDo } from '../models/todoModel.js';

const router = express.Router();


router.post('/', async (request, response) => {
    try {
        if (
            !request.body.title 
        ) {
            return response.status(400).send({
                message: 'send all rq fields: title',
            });
        }
        const newToDo = {
            title: request.body.title,
         
        };
        
        const todo = await toDo.create(newToDo);
        return response.status(201).send(todo);

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message })
    }

});

export default router;