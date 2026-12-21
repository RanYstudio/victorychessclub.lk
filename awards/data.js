// =====================================================================
//  VCC Excellence Awards 2027 - edit this file to change the details.
//  (People, winners and photos are added from the Admin page of the main site.)
// =====================================================================
const AWARD_EVENT={
 date:'',            // ceremony date and time, e.g. '2027-12-20T17:00:00+05:30'  (leave '' until confirmed)
 durationHours:3,    // used for "Add to calendar"
 venue:'',           // e.g. 'Grand Ballroom, Hotel Name'
 address:'',         // e.g. 'Street, City'
 mapUrl:'',          // a Google Maps link to the venue (optional)
 whatsapp:'94713166560',
 about:'The VCC Excellence Awards honour the players, teams, schools and volunteers whose talent, effort and sportsmanship keep chess growing in our community. Join us for an evening that celebrates the best of the year.',
 programme:[         // e.g. ['5:00 PM','Guests arrive'], ['6:00 PM','Awards presentation']
 ],
 info:[              // e.g. {label:'Dress code',text:'Smart formal'}, {label:'Entry',text:'By invitation'}
 ]
};
// icon choices: trophy, crown, star, rise, teach, fair, heart, team, school
const AWARD_GROUPS=[
 {id:'zonal',name:'Udugama Zonal',blurb:'Awards for the schools and players of the Udugama Zone.',categories:[
  {name:'Best Player (Boys)',icon:'crown',prize:['Certificate','Medal','Plaque']},
  {name:'Best Player (Girls)',icon:'crown',prize:['Certificate','Medal','Plaque']},
  {name:'Best Chess Team (Girls)',icon:'team',prize:['7 Certificates','Plaque']},
  {name:'Best Chess Team (Boys)',icon:'team',prize:['7 Certificates','Plaque']},
  {name:'Emerging Player (Boys)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Emerging Player (Girls)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Best Primary Chess Team (Boys)',icon:'team',prize:['7 Certificates','Plaque']},
  {name:'Best Primary Chess Team (Girls)',icon:'team',prize:['7 Certificates','Plaque']},
  {name:'Overall Best School',icon:'school',prize:['Plaque']},
  {name:'Best Rated Player',icon:'star',prize:['Certificate','Medal']},
  {name:'Best Primary Challenger Player (Boys)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Best Primary Challenger Player (Girls)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Rated Players',icon:'star',prize:['Certificate','Medals'],count:7},
  {name:'Best Emerging School',icon:'school',prize:['Plaque']},
  {name:'Excellent Awards',icon:'trophy',prize:[],count:3}
 ]},
 {id:'vcc',name:'Victory Chess Club',blurb:'Awards for the members of our own club.',categories:[
  {name:'Best Player (Boys)',icon:'crown',prize:['Certificate','Medal']},
  {name:'Best Player (Girls)',icon:'crown',prize:['Certificate','Medal']},
  {name:'Emerging Player (Boys)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Emerging Player (Girls)',icon:'rise',prize:['Certificate','Medal']},
  {name:'Excellent Awards',icon:'trophy',prize:[]}
 ]}
];
