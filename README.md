# Lovable Clone

Lovable Clone is an AI-powered app builder built with LangGraph.

It works like a small development team. You give it a natural language project request, and it plans the project, breaks it into coding tasks, and creates the required files step by step.

## Architecture

**Planner Agent**  
Understands the user request and creates a clear project plan.

**Architect Agent**  
Breaks the plan into file-level engineering tasks.

**Coder Agent**  
Writes the actual code into the project files using available file tools.

![Coder Agent Architecture](resources/flow_chart.png)

## Tech Stack

- LangGraph
- LangChain
- Groq
- Pydantic
- Python

## Getting Started

### Prerequisites

Make sure you have:

- Python installed
- `uv` installed
- A Groq account and API key

## Installation and Startup

1. Create a virtual environment:

```bash
uv venv
```

2. Activate the virtual environment:

```bash
.venv\Scripts\activate
```

3. Install dependencies:

```bash
uv pip install -r pyproject.toml
```

4. Create a `.env` file and add your Groq API key:

```env
GROQ_API_KEY=your_api_key_here
```

5. Start the application:

```bash
python main.py
```

## Example Prompts

- Create a to-do list application using HTML, CSS, and JavaScript.
- Create a simple calculator web application.
- Create a simple blog API in FastAPI with a SQLite database.

## Output

The generated project files are saved inside the `generated_project` folder.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.
