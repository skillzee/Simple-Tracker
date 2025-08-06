import { Request, Response } from "express";
import { Agent } from "../models/agent";

export class AgentController {
  public async addAgent(req: Request, res: Response): Promise<void> {
    try {
      const agentData = req.body;
      const newAgent = new Agent(agentData);
      await newAgent.save();
      res.status(201).json(newAgent);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Error adding agent",
          error: error instanceof Error ? error.message : String(error),
        });
    }
  }

  public async fetchAgents(req: Request, res: Response): Promise<void> {
    try {
      const agents = await Agent.find();
      res.status(200).json(agents);
    } catch (error) {
      res
        .status(500)
        .json({
          message: "Error fetching agents",
          error: error instanceof Error ? error.message : String(error),
        });
    }
  }
}
