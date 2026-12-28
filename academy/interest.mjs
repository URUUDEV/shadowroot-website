// Descriptive enquiry context only; this never grants enrolment or authorises a charge.
export function academyInterestLines({name,stage,monthlyFee}){
 if(!name)return [];
 return [`Academy programme: ${name}`,stage==='entry'?'Status: Entry pathway in planning; adults 18+.':'Status: Proposed future course outline; adults 18+; dates and course terms to be confirmed.',`Academy starting membership offer: ZMW ${monthlyFee}/month. Benefits and course inclusion are still being defined; interest registration only.`];
}
