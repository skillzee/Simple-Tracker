import { Schema, model, Document } from 'mongoose';

interface IHospital extends Document {
    name: string;
    location: string;
    contactInfo: string;
}

const hospitalSchema = new Schema<IHospital>({
    name: { type: String, required: true },
    location: { type: String, required: true },
    contactInfo: { type: String, required: true }
});

const Hospital = model<IHospital>('Hospital', hospitalSchema);

export default Hospital;