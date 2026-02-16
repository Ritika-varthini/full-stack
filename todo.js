<!DOCTYPE html>
<html ng-app="todoApp">
<head>
    <meta charset="UTF-8">
    <title>AngularJS Todo App</title>

    <!-- AngularJS CDN -->
    <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>

    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f4f4;
            padding: 40px;
        }

        .container {
            max-width: 400px;
            background: #fff;
            padding: 20px;
            border-radius: 6px;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        ul {
            list-style: none;
            padding: 0;
        }

        li {
            padding: 8px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .completed {
            text-decoration: line-through;
            color: gray;
        }

        button {
            margin-left: 10px;
        }
    </style>
</head>

<body ng-controller="TodoController">

<div class="container">
    <h2>Todo List</h2>

    <form ng-submit="addTodo()">
        <input type="text" ng-model="newTodo" placeholder="Add new task" required>
        <button type="submit">Add</button>
    </form>

    <ul>
        <li ng-repeat="todo in todos">
            <span ng-class="{completed: todo.done}">
                <input type="checkbox" ng-model="todo.done">
                {{ todo.text }}
            </span>
            <button ng-click="removeTodo($index)">❌</button>
        </li>
    </ul>

    <p>
        Remaining tasks: {{ remaining() }}
    </p>
</div>

<script>
    var app = angular.module('todoApp', []);

    app.controller('TodoController', function($scope) {

        $scope.todos = [
            { text: 'Learn AngularJS', done: false },
            { text: 'Build a Todo App', done: false }
        ];

        $scope.addTodo = function() {
            $scope.todos.push({
                text: $scope.newTodo,
                done: false
            });
            $scope.newTodo = '';
        };

        $scope.removeTodo = function(index) {
            $scope.todos.splice(index, 1);
        };

        $scope.remaining = function() {
            var count = 0;
            angular.forEach($scope.todos, function(todo) {
                if (!todo.done) count++;
            });
            return count;
        };
    });
</script>

</body>
</html>
