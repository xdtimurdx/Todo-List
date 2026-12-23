import json
import os
import webview

TASKS_FILE = "tasks.json"


class TodoApp:

    def __init__(self):
        self.tasks = self.load()

    def load(self):
        if os.path.exists(TASKS_FILE):
            with open(TASKS_FILE, "r") as f:
                return json.load(f)
        return []

    def save(self):
        with open (TASKS_FILE, "w") as f:
            json.dump(self.tasks, f, indent=2)

    def get_tasks(self):
        return self.tasks

    def add(self,text):
        self.tasks.append(text)
        self.save()
        return self.tasks

    def remove(self,index):
        self.tasks.pop(index)
        return self.tasks


app = TodoApp()

page = os.path.abspath("index.html")

webview.create_window("My Todo List", f"file://{page}", js_api=app, width=600, height=900)

webview.start()
