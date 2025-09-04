//ToDoForm.jsx
import Plus from "./assets/Plus.jsx";

const ToDoForm = ({ newItem, setNewItem}) => {
    return (
        <div className="todo">
            <form className="new-task">
                <div>
                    <input
                        type="text"
                        value={newItem}
                        onChange={(e) => setNewItem(e.target.value)}
                        className="input"
                        placeholder="toodoo"
                    />
                </div>
                <button className="button"><Plus /></button>
            </form>
        </div>
    );
};

export default ToDoForm;
