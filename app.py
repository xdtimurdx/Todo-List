import os
import webview

class TodoApp:

    def __init__(self):
        self.tasks = []

    def add(self,text):
        self.tasks.append(text)
        return self.tasks

    def remove(self,index):
        self.tasks.pop(index)
        return self.tasks


app = TodoApp()

page = os.path.abspath("index.html")

webview.create_window(
    "My Todo List", f"file://{page}", js_api=app , width=600, height=900
)

webview.start(debug=True)