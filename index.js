const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(express.json());

//smartdbUser
//PEP2zuTIe9vLkq1R

//mongodb
const uri = "mongodb+srv://smartdbUser:PEP2zuTIe9vLkq1R@cluster0.tachy23.mongodb.net/?appName=Cluster0";


app.get('/', (req, res) => {
  res.send('Smart server is running')
});

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


async function run() {
  try {
    await client.connect();

    const db = client.db('smart_db');
    const productsCoolection = db.collection('products');
     
    app.get('/products', async (req, res) => {

      console.log(req.query)
      const email = req.query.email;
      const query = {}
      if (email) {
        query.email = email;
      }

       const cursor = productsCoolection.find[(query)];
      //sort({price_min: -1}).limit(5);
      const result = await cursor.toArray();
      res.send(result)
    });

    app.get('/products/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await productsCoolection.findOne(query);
      res.send(result)
    })

    app.post('/products', async (req, res) => {
      const newProduct = req.body;
      const result = await productsCoolection.insertOne(newProduct);
      res.send(result);
    })


    
    app.patch('/products/:id', async(req, res) => {
      const id = req.params.id;
      const updateDProduct = req.body;
      const query = { _id: new ObjectId(id) }
      const update = {
        $set: {
          name: updateDProduct.name,
          price: updateDProduct.price
        }
      }

      const result = await productsCoolection.updateOne(query, update)
      res.send(result)
     })

    app.delete('/products/:id', async(req, res) => {
      const id = req.params.id;
      const query = {_id: new ObjectId(id) }
      const result = await productsCoolection.deleteOne(query);
      res.send(result);
    })


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  }
  finally {
    
  }
}
run().catch(console.dir)



app.listen(port, () => {
  console.log(`Smart server is running on port: ${port}`)
});