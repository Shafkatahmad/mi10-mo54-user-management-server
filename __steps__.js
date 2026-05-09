/**
 * 1. Create a post api on the server side
 * 2. Client side send data via post
 * 3. Set fetch method inside the fetch options (second parameter)
 * 4. Options will have 3 things. 1-> method, 2-> header, 3-> body: JSON.stringify(object)
 *          method: 'POST'
 *          header: 'content-type': 'application/json'
 *          body: JSON.stringify() **we have to send data in JSON.stringify() formate
 * 
 * 5. On the server side: don't forget to use express.json() middleware
 */