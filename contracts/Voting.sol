// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Voting {
    struct Candidate {
        uint256 id;
        string name;
        string description;
        string imageUrl;
        uint256 voteCount;
    }

    struct Voter {
        bool isRegistered;
        bool hasVoted;
        uint256 votedCandidateId;
    }

    address public admin;
    bool public votingActive;
    uint256 public votingEndTime;
    uint256 public totalVotes;

    mapping(uint256 => Candidate) public candidates;
    mapping(address => Voter) public voters;
    uint256 public candidatesCount;

    event CandidateAdded(uint256 indexed candidateId, string name);
    event VoterRegistered(address indexed voter);
    event VoteCast(address indexed voter, uint256 indexed candidateId);
    event VotingStarted(uint256 endTime);
    event VotingEnded();

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier votingIsActive() {
        require(votingActive, "Voting is not active");
        require(block.timestamp < votingEndTime, "Voting has ended");
        _;
    }

    constructor() {
        admin = msg.sender;
        votingActive = false;
    }

    function addCandidate(
        string memory _name,
        string memory _description,
        string memory _imageUrl
    ) public onlyAdmin {
        candidatesCount++;
        candidates[candidatesCount] = Candidate({
            id: candidatesCount,
            name: _name,
            description: _description,
            imageUrl: _imageUrl,
            voteCount: 0
        });
        emit CandidateAdded(candidatesCount, _name);
    }

    function registerVoter(address _voter) public onlyAdmin {
        require(!voters[_voter].isRegistered, "Voter already registered");
        voters[_voter].isRegistered = true;
        emit VoterRegistered(_voter);
    }

    function startVoting(uint256 _durationInMinutes) public onlyAdmin {
        require(!votingActive, "Voting already active");
        require(candidatesCount > 0, "No candidates added");
        votingActive = true;
        votingEndTime = block.timestamp + (_durationInMinutes * 1 minutes);
        emit VotingStarted(votingEndTime);
    }

    function endVoting() public onlyAdmin {
        require(votingActive, "Voting not active");
        votingActive = false;
        emit VotingEnded();
    }

    function vote(uint256 _candidateId) public votingIsActive {
        require(voters[msg.sender].isRegistered, "You are not registered to vote");
        require(!voters[msg.sender].hasVoted, "You have already voted");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");

        voters[msg.sender].hasVoted = true;
        voters[msg.sender].votedCandidateId = _candidateId;
        candidates[_candidateId].voteCount++;
        totalVotes++;

        emit VoteCast(msg.sender, _candidateId);
    }

    function getCandidate(uint256 _candidateId) public view returns (
        uint256 id,
        string memory name,
        string memory description,
        string memory imageUrl,
        uint256 voteCount
    ) {
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");
        Candidate memory c = candidates[_candidateId];
        return (c.id, c.name, c.description, c.imageUrl, c.voteCount);
    }

    function getAllCandidates() public view returns (Candidate[] memory) {
        Candidate[] memory allCandidates = new Candidate[](candidatesCount);
        for (uint256 i = 1; i <= candidatesCount; i++) {
            allCandidates[i - 1] = candidates[i];
        }
        return allCandidates;
    }

    function getVotingStatus() public view returns (
        bool isActive,
        uint256 endTime,
        uint256 totalVotesCast,
        uint256 totalCandidates
    ) {
        return (votingActive, votingEndTime, totalVotes, candidatesCount);
    }

    function getWinner() public view returns (
        uint256 winnerId,
        string memory winnerName,
        uint256 winnerVotes
    ) {
        require(!votingActive || block.timestamp >= votingEndTime, "Voting still active");
        require(candidatesCount > 0, "No candidates");

        uint256 maxVotes = 0;
        uint256 winningId = 0;

        for (uint256 i = 1; i <= candidatesCount; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                winningId = i;
            }
        }

        return (winningId, candidates[winningId].name, maxVotes);
    }
}
