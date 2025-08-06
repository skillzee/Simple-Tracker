import { Request, Response } from "express";
import { Sample } from "../models/sample";

export class SampleController {
  public addSample = async (req: Request, res: Response): Promise<void> => {
    try {
      const sampleData = req.body;
      const newSample = new Sample(sampleData);
      await newSample.save();
      res.status(201).json(newSample);
    } catch (error) {
      res.status(500).json({
        message: error instanceof Error ? error.message : String(error),
      });
    }
  };

  public markSampleCollected = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { sampleId } = req.params;
      const updatedSample = await Sample.findByIdAndUpdate(
        sampleId,
        { status: "collected" },
        { new: true }
      );
      res.status(200).json(updatedSample);
    } catch (error) {
      res.status(500).json({
        message: error instanceof Error ? error.message : String(error),
      });
    }
  };

  public fetchSamplesForAgent = async (
    req: Request,
    res: Response
  ): Promise<void> => {
    try {
      const { agentId } = req.params;
      const samples = await Sample.find({ agent: agentId });
      res.status(200).json(samples);
    } catch (error) {
      res.status(500).json({
        message: error instanceof Error ? error.message : String(error),
      });
    }
  };
}
