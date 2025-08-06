import { Schema, model, Document } from 'mongoose';

export interface ISample extends Document {
    sampleType: string;
    status: 'pending' | 'collected' | 'delayed';
    collectionDate: Date;
    associatedAgent: string; // Reference to the agent who collected the sample
}

const sampleSchema = new Schema<ISample>({
    sampleType: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'collected', 'delayed'],
        default: 'pending',
    },
    collectionDate: {
        type: Date,
        required: true,
    },
    associatedAgent: {
        type: Schema.Types.ObjectId,
        ref: 'Agent',
        required: true,
    },
}, {
    timestamps: true,
});

export const Sample = model<ISample>('Sample', sampleSchema);

