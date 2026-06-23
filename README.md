# WEB103 Project 3 - *Taste of Ethiopia*

Submitted by: **Samuel Alemu*

About this web app: ****Taste of Ethiopia Community Space** is a virtual community platform that helps users discover Ethiopian cultural events by location. Users can explore interactive locations such as Addis Coffee House, Lalibela Cultural Center, Meskel Market Hall, and Ethio Jazz Lounge. Each location has its own dedicated page displaying upcoming events, workshops, cultural gatherings, and community activities. The application is built with React, Express, and PostgreSQL, with data served through a custom API and stored in a Render-hosted database.
**

Time spent: **4** hours

## Required Features

The following **required** functionality is completed:

<!-- Make sure to check off completed functionality below -->

- [x] **The web app uses React to display data from the API**
- [x] **The web app is connected to a PostgreSQL database, with an appropriately structured Events table**
  - [x]  **NOTE: Your walkthrough added to the README must include a view of your Render dashboard demonstrating that your Postgres database is available**
  - [x]  **NOTE: Your walkthrough added to the README must include a demonstration of your table contents. Use the psql command 'SELECT * FROM tablename;' to display your table contents.**
- [x] **The web app displays a title.**
- [x] **Website includes a visual interface that allows users to select a location they would like to view.**
  - [x] *Note: A non-visual list of links to different locations is insufficient.* 
- [x] **Each location has a detail page with its own unique URL.**
- [x] **Clicking on a location navigates to its corresponding detail page and displays list of all events from the `events` table associated with that location.**

The following **optional** features are implemented:

- [ ] An additional page shows all possible events
  - [ ] Users can sort *or* filter events by location.
- [ ] Events display a countdown showing the time remaining before that event
  - [ ] Events appear with different formatting when the event has passed (ex. negative time, indication the event has passed, crossed out, etc.).

The following **additional** features are implemented:

- [ ] List anything else that you added to improve the site's functionality!

## Video Walkthrough

Here's a walkthrough of implemented required features:

<<div>
    <a href="https://www.loom.com/share/18b4a04ee36743d9a68f91808cd69dda">
      <p>UnityGrid Plaza - 22 June 2026 - Watch Video</p>
    </a>
    <a href="https://www.loom.com/share/18b4a04ee36743d9a68f91808cd69dda">
      <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/18b4a04ee36743d9a68f91808cd69dda-db17c5b79c8b04fb-full-play.gif#t=0.1">
    </a>
  </div>
GIF created with imgur


## Notes

One of the biggest challenges was setting up the PostgreSQL database and connecting it to the application through a custom Express API. Configuring the database connection, creating and seeding the tables, and ensuring the frontend could correctly retrieve data from the backend required careful debugging. Another challenge was designing the relationship between locations and events so that each location displayed only its associated events. Building dynamic routes in React and integrating them with backend API endpoints also helped reinforce full-stack development concepts such as REST APIs, database queries, and client-server communication.

## License

Copyright [2026] [Samuel Alemu]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.