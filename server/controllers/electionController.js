import Election from '../models/Election.js';

/**
 * Initiates a new sovereign electoral session.
 */
export const createElection = async (req, res) => {
  try {
    const election = new Election(req.body);

    // Automated Sub-Territory Initialization
    const divisions = [];
    if (election.type === 'LocalBody' && election.wardCount) {
      for (let i = 1; i <= election.wardCount; i++) {
        divisions.push({ name: `Ward ${i}`, number: i });
      }
    } else if (election.type === 'Assembly' && election.totalConstituencies) {
      for (let i = 1; i <= election.totalConstituencies; i++) {
        divisions.push({ name: `${election.constituencyName || 'Constituency'} Seat ${i}`, number: i });
      }
    } else if (election.type === 'Parliament') {
      if (election.assemblySegments && election.assemblySegments.length > 0) {
        election.assemblySegments.forEach((seg, idx) => {
          divisions.push({ 
            name: seg.name || `Segment ${idx + 1}`, 
            number: idx + 1,
            code: seg.code 
          });
        });
      } else if (election.totalAssemblySegments) {
        for (let i = 1; i <= election.totalAssemblySegments; i++) {
          divisions.push({ name: `${election.segmentName || 'Segment'} ${i}`, number: i });
        }
      }
    }
    
    if (divisions.length > 0) {
      election.divisions = divisions;
    }

    await election.save();
    
    res.status(201).json({
      message: 'Sovereign electoral protocol synchronized and territories initialized.',
      election
    });
  } catch (error) {
    res.status(400).json({ message: `Protocol Synchronization Failure: ${error.message}` });
  }
};

/**
 * Retrieves all synchronized electoral sessions from the ledger.
 */
export const getAllElections = async (req, res) => {
  try {
    const elections = await Election.find().sort({ createdAt: -1 });
    res.json(elections);
  } catch (error) {
    res.status(500).json({ message: `Ledger Retrieval Failure: ${error.message}` });
  }
};
