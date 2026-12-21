# mini-message-board

![Add Message Form](./public/imgs/message-board.png)
![Message Board](./public/imgs/new-message-form.png)

## What?

A small Express app, mainly to practice the MVC pattern along with server-side validation, working with databases, and deploying backend.

## Features

- Home Route (/): Message board, displays all messages stored in the database
- New Route (/new): A Form to add a new message
- Message Details Route (/message\<message-id>): Displays the message details
  > **_NOTE:_** Those are all the available routes, navigating to any other route will display a 404 error page.
- Server-side form validation using `express-validator`
- PostgreSQL database to store messages with `node-postgres` to query it
- Error handling
