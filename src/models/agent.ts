import mongoose, { Document, Schema } from 'mongoose';

export interface IAgent extends Document {
    name: string;
    contact: string;
    hospital: Schema.Types.ObjectId;
}

const agentSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    contact: {
        type: String,
        required: true,
    },
    hospital: {
        type: Schema.Types.ObjectId,
        ref: 'Hospital',
        required: true,
    },
}, {
    timestamps: true,
});

export const Agent = mongoose.model<IAgent>('Agent', agentSchema);

// export default Agent;