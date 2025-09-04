import express from 'express';
import { toDo } from '../models/todoModel.js';
import cors from 'cors';

const router = express.Router();
const app = express();
app.use(cors());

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

router.get('/', async (request, response) => {
    try {
        const todo = await toDo.find({});

        return response.status(200).json(
            {
                data: todo
            });

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message })
    }
});


// Route to Delete ToDos
router.delete('/:id', async (request, response) => {
    try {
        const { id } = request.params;

        const todo = await toDo.findByIdAndDelete(id);
        if (!todo) {
            return response.status(404).json({ message: 'todo not found' })
        }

        return response.status(200).send({ message: 'successfully deleted todo' });

    } catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message })
    }
});

router.put('/:id', async (request, response) => {
  try {
    const { id } = request.params;

    if (!request.body.title) {
      return response.status(400).json({ message: 'You need to include request field: title' });
    }

    const updatedToDo = await toDo.findByIdAndUpdate(
      id,
      { title: request.body.title },
      { new: true }
    );

    if (!updatedToDo) {
      return response.status(404).json({ message: 'todo not found' });
    }

    return response.status(200).json(updatedToDo);

  } catch (error) {
    console.log(error.message);
    return response.status(500).send({ message: error.message });
  }
});



export default router;