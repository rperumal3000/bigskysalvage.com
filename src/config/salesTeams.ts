export type SalesTeamMember = {
  name: string;
  extension: string;
  directLocal: string;
};

export type SalesTeam = {
  id: string;
  label: string;
  tollFree: string;
  members: SalesTeamMember[];
};

export const salesTeams: SalesTeam[] = [
  {
    id: "team-001",
    label: "Sales Team 001",
    tollFree: "(866) 610-6637",
    members: [
      { name: "Tony Bernard", extension: "101", directLocal: "(407) 610-5881" },
      { name: "Sean Smith", extension: "102", directLocal: "(407) 610-6448" },
      { name: "Jason Henry", extension: "103", directLocal: "(407) 610-6252" },
      { name: "Anna Bridget", extension: "104", directLocal: "(407) 610-6182" },
      { name: "Emy Hayes", extension: "105", directLocal: "(407) 610-6622" },
      { name: "Amanda Bernard", extension: "106", directLocal: "(407) 610-6602" },
      { name: "Benson White", extension: "107", directLocal: "(407) 610-6551" },
      { name: "William Parker", extension: "108", directLocal: "(407) 610-6577" }
    ]
  },
  {
    id: "team-002",
    label: "Sales Team 002",
    tollFree: "(866) 906-6144",
    members: [
      { name: "Cyril William", extension: "101", directLocal: "(321) 441-2855" },
      { name: "Kevin Thomson", extension: "102", directLocal: "(321) 441-4981" },
      { name: "Scott Miller", extension: "103", directLocal: "(321) 441-9618" },
      { name: "David Lobo", extension: "104", directLocal: "(321) 594-2526" },
      { name: "Korina Lucas", extension: "105", directLocal: "(321) 594-2480" },
      { name: "Ben Walker", extension: "106", directLocal: "(321) 777-6913" }
    ]
  },
  {
    id: "team-003",
    label: "Sales Team 003",
    tollFree: "(866) 992-7988",
    members: [
      { name: "Steve Adams", extension: "101", directLocal: "(321) 465-7213" }
    ]
  }
];
