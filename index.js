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

// mirar url para acceder a los datos en https://developers.hubspot.es/docs/api-reference/latest/crm/objects/objects/get-object?playground=open
// nota con esta url solo se mira el esquema, posiblemente necesite los datos de crm.objects.contacts.read para extraer las propiedades que necesito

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


// tienes que pasarselo en la url de peticion como parametro para que funcione: http://localhost:3000/update?id=
// el endpoint busca el objeto usando el mail como clave.

app.get('/update-cobj', async (req, res) => {

    const id = req.query.id;
    /**
    const listaCompleta = req.query.allData ? JSON.parse(req.query.allData) : [];
    console.log(listaCompleta); 
 */

    const getContact = `https://api.hubapi.com/crm/v3/objects/2-73922131/${id}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
      //  const response = await axios.get(getContact, { headers });
        //const data = response.data;

        // res.json(data);
        res.render('update',{ title: 'Update Custom Object Form | Integrating With HubSpot I Practicum.' /** , data */});
        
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

    const email = req.query.email;
    const updateContact = `https://api.hubapi.com/crm/v3/objects/contacts/${email}?idProperty=email`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try { 
        await axios.patch(updateContact, update, { headers } );
        res.redirect('back');
    } catch(err) {
        console.error(err);
    }

});

/** 
* * This is sample code to give you a reference for how you should structure your calls. 

* * App.get sample
app.get('/contacts', async (req, res) => {
    const contacts = 'https://api.hubspot.com/crm/v3/objects/contacts';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
    try {
        const resp = await axios.get(contacts, { headers });
        const data = resp.data.results;
        res.render('contacts', { title: 'Contacts | HubSpot APIs', data });      
    } catch (error) {
        console.error(error);
    }
});

* * App.post sample
app.post('/update', async (req, res) => {
    const update = {
        properties: {
            "favorite_book": req.body.newVal
        }
    }

    const email = req.query.email;
    const updateContact = `https://api.hubapi.com/crm/v3/objects/contacts/${email}?idProperty=email`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try { 
        await axios.patch(updateContact, update, { headers } );
        res.redirect('back');
    } catch(err) {
        console.error(err);
    }

});
*/


// * Localhost
app.listen(3000, () => console.log('Listening on http://localhost:3000'));