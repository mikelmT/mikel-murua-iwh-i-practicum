require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
const path = require('path');

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


// * Please DO NOT INCLUDE the private app access token in your repo. Don't do this practicum in your normal account.
const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_ACCESS;

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom object data. Pass this data along to the front-end and create a new pug template in the views folder.

// * Code for Route 1 goes here

app.get('/', async (req, res) => {

    const objects_data = 'https://api.hubapi.com/crm/objects/2026-09/2-73922131?properties=nombre_de_repositorio,hubspot_owner_id,url_del_repositorio';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }

    try {
        const resp = await axios.get(objects_data, { headers });
        const data = resp.data.results;
        res.render('homepage', { title: 'Contacts | HubSpot APIs', data });      
    } catch (error) {
        console.error(error);
    }

});

// TODO: ROUTE 2 - Create a new app.get route for the form to create or update new custom object data. Send this data along in the next route.

// * Code for Route 2 goes here


app.get('/update-cobj', async (req, res) => {
    
    const id = req.query.id;
    
    try {
        res.render('update',{ title: 'Update Custom Object Form | Integrating With HubSpot I Practicum.'});
    } catch(err) {
        console.error(err);
    }

});


// TODO: ROUTE 3 - Create a new app.post route for the custom objects form to create or update your custom object data. Once executed, redirect the user to the homepage.

// * Code for Route 3 goes here

app.post('/update-cobj', async (req, res) => {
    const update = {
        properties: {
            "nombre_de_repositorio": req.body.nombre_de_repositorio,
            "hubspot_owner_id": req.body.hubspot_owner_id,
            "url_del_repositorio": req.body.url_del_repositorio,
        }
    }

    const updateContact = `https://api.hubapi.com/crm/objects/2026-09/2-73922131`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try { 
        await axios.post(updateContact, update, { headers } );
        res.redirect('/');
    } catch(err) {
        console.error(err);
    }
});


// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));