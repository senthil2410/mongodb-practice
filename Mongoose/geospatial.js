import mongoose from "mongoose";

const geospatial=async()=>
{
  try {
    await mongoose.connect('mongodb://localhost:27017/test');

    console.log('Connected to MongoDB');

    const placeSchema = new mongoose.Schema({

      name: { type: String, required: true, unique: true },
    
      location: {
        type: {
          type: String,
          enum: ['Point'],   
          required: true,
        },

        coordinates: {
          type: [Number],     
          required: true,
        },
      },
    });

    placeSchema.index({ location: '2dsphere' });

    const Place = mongoose.model('Place', placeSchema);


  //    await Place.insertMany([
  //   {
  //     name: 'A2b',
  //     location: {
  //       type: 'Point',
  //       coordinates: [12.83192843806627, 80.22961216466683],
  //     },
  //   },
  //   {
  //     name: 'Velachery',
  //     location: {
  //       type: 'Point',
  //       coordinates: [12.956529835489935, 80.23633703362266],
  //     },
  //   }
  // ]);


    const nearbyPlaces = await Place.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [12.830064228888798, 80.22328686734565],
          },
          $maxDistance: 5000,
        },
      },
    });

    console.log('Found places ', nearbyPlaces);
  } 
  catch (err)
  {
    console.error(err);
  } 
  finally 
 {
    mongoose.connection.close();
 }

}
geospatial();


