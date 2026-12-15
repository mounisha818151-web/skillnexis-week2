import { useState, useEffect } from "react";
import "./App.css";

function App() {

    const [task, setTask] = useState("");

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("myTasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    useEffect(() => {
        localStorage.setItem("myTasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(e) {
        e.preventDefault();

        if (!task.trim()) return;

        setTasks([...tasks, {
            id: Date.now(),
            text: task,
            completed: false
        }]);

        setTask("");
    }

    function toggleTask(id) {
        setTasks(tasks.map(item =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        ));
    }

    function deleteTask(id) {
        setTasks(tasks.filter(item => item.id !== id));
    }
    function toggleTask(id) {
    setTasks(tasks.map(item =>
        item.id === id
            ? { ...item, completed: !item.completed }
            : item
    ));
}

    return (
        <div className="app">

            <section className="hero" id="home">

                <img
                    className="hero-illustration"
                    src="/todo-hero-illustration.jpg"
                    alt="Woman working at a desk"
                />

                <div className="hero-overlay"></div>

                <nav className="navbar">
                    <a href="#home">HOME</a>
                    <a href="#add">ADD TASK</a>
                    <a href="#list">TASK LIST</a>
                    <a href="#about">ABOUT</a>
                    <a href="#contact">CONTACT US</a>
                </nav>

               <div className="hero-content">
    <h1>MAIN CHARACTER.<br />MAIN PRIORITIES.</h1>

    <p>
        Take charge of your day, check off your goals,
        and make productivity your thing.
    </p>
</div>

            </section>

{/* ADD TASK PAGE */}
<section className="tasks-section" id="add">

    <h2>ADD YOUR TASK</h2>

    <form onSubmit={addTask}>
        <input
            value={task}
            onChange={e => setTask(e.target.value)}
            placeholder="Enter your task"
        />

        <button type="submit">ADD TASK +</button>
    </form>
    

</section>


{/* TASK LIST PAGE */}
<section className="task-list-section" id="list">

    <h2>YOUR TASK LIST</h2>

    <p className="task-summary">
        Pending: {tasks.filter(t => !t.completed).length}
        {" | "}
        Completed: {tasks.filter(t => t.completed).length}
    </p>

    <div className="task-list">

        {tasks.length === 0 && (
            <p className="empty-message">
                No tasks yet. Add something to get started!
            </p>
        )}

        {tasks.map(item => (
            <div className="task-item" key={item.id}>

                  <div className="task-content">
    <input
        type="checkbox"
        checked={item.completed}
        onChange={() => toggleTask(item.id)}
    />

    <span className={item.completed ? "completed" : ""}>
        {item.text}
    </span>
</div>

                <button onClick={() => deleteTask(item.id)}>
                    DELETE
                </button>

            </div>
        ))}

    </div>

</section>

  <section className="about-section" id="about">

    <div className="about-content">
        <p className="about-label">A LITTLE ABOUT US</p>

        <h2>
            YOUR DAY.
            <br />
            YOUR RULES.
        </h2>

        <p className="about-description">
            We believe productivity should feel simple, not stressful.
            Our To-Do App helps you organize your thoughts, manage
            your priorities, and turn everyday goals into achievements.
        </p>
    </div>

    <div className="about-features">
        <div className="feature">
            <span>01</span>
            <h3>STAY ORGANIZED</h3>
            <p>Keep all your daily tasks in one place.</p>
        </div>

        <div className="feature">
            <span>02</span>
            <h3>TRACK PROGRESS</h3>
            <p>See what is pending and what you have completed.</p>
        </div>

        <div className="feature">
            <span>03</span>
            <h3>MAKE IT HAPPEN</h3>
            <p>Turn your plans into small daily wins.</p>
        </div>
    </div>

</section>

           
<section className="contact-section" id="contact">

    <div className="contact-info">
        <p className="contact-label">LET'S CONNECT</p>

        <h2>
            LET'S MAKE
            <br />
            THINGS HAPPEN.
        </h2>

        <p className="contact-description">
            Have a question, suggestion, or feedback?
            We'd love to hear from you. Drop us a message
            and let's make your day more productive!
        </p>

        <div className="contact-details">
            <p>✉ hello@yourtaskapp.com</p>
            <p>✦ HERE TO HELP YOU STAY ORGANIZED</p>
        </div>
    </div>

    <div className="contact-form-container">
        <h3>SEND US A MESSAGE</h3>

        <form onSubmit={e => {
            e.preventDefault();
            alert("Thank you for contacting us!");
            e.target.reset();
        }}>
            <input type="text" placeholder="Firstname" required />
            <input type="text" placeholder="Lastname" required />
            <input type="email" placeholder="Email address" required />
            <textarea placeholder="Your message..." required></textarea>

            <button type="submit">SEND MESSAGE ↗</button>
        </form>
    </div>

</section>
<footer className="footer">
    <h3>DAYFLOW.</h3>

    <p>MAKE EVERY DAY COUNT.</p>

    <div className="footer-links">
        <a href="#home">HOME</a>
        <a href="#about">ABOUT</a>
        <a href="#contact">CONTACT</a>
    </div>

    <p className="copyright">
        © 2026 DAYFLOW. ALL RIGHTS RESERVED.
    </p>
</footer>

        </div>
    );
}

export default App;
