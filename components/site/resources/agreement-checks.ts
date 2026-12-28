/** The 72 public questions behind the subcontract comparator, grouped by topic. */
export const agreementChecks: { name: string; checks: { id: string; question: string }[] }[] = [
  {
    name: "Coverage and limits",
    checks: [
      {
        id: "L01",
        question:
          "What limit does the agreement specify for each general liability occurrence involving bodily injury or property damage?",
      },
      {
        id: "L02",
        question:
          "Does the agreement call for a separate $2 million aggregate per project or a limit shared across jobs?",
      },
      {
        id: "L03",
        question: "What aggregate does the agreement require for products and completed operations?",
      },
      {
        id: "L04",
        question: "Does the liability clause give personal and advertising injury its own $1 million limit?",
      },
      {
        id: "L05",
        question: "Does the agreement require one combined auto limit of at least $1 million per accident?",
      },
      {
        id: "L06",
        question: "Who must carry workers’ compensation under this agreement?",
      },
      {
        id: "L07",
        question: "What employers’ liability limit applies to each accident?",
      },
      {
        id: "L08",
        question: "How much coverage does the agreement require for disease affecting one employee?",
      },
      {
        id: "L09",
        question: "What is the total employers’ liability limit for disease across all employees?",
      },
      {
        id: "L10",
        question: "What excess or umbrella limit applies to each occurrence?",
      },
      {
        id: "L11",
        question: "What aggregate must the subcontractor carry on its excess or umbrella policy?",
      },
      {
        id: "L12",
        question: "Does the umbrella sit over general liability, commercial auto and employers’ liability?",
      },
    ],
  },
  {
    name: "Additional insureds and priority",
    checks: [
      {
        id: "A01",
        question: "Who besides the contractor must be an additional insured while work is underway?",
      },
      {
        id: "A02",
        question:
          "Does the agreement require additional insured status for completed operations under the general liability policy?",
      },
      {
        id: "A03",
        question: "Who must be an additional insured under the umbrella while work is underway?",
      },
      {
        id: "A04",
        question: "Does the umbrella extend additional insured protection to completed work?",
      },
      {
        id: "A05",
        question: "Do the same protections apply if your subcontractor hires another trade?",
      },
      {
        id: "A06",
        question:
          "Does the auto provision cover the owner, contractor and their officers, agents and employees as additional insureds?",
      },
      {
        id: "A07",
        question:
          "Does the general liability clause require the sub’s policy to respond first without seeking a contribution from yours?",
      },
      {
        id: "A08",
        question: "How does the subcontractor’s umbrella interact with an additional insured’s own policy?",
      },
      {
        id: "A09",
        question:
          "Is commercial auto coverage primary and noncontributory for all required additional insureds?",
      },
      {
        id: "A10",
        question: "What does the agreement say about the priority of the contractor’s own insurance?",
      },
    ],
  },
  {
    name: "Waivers of subrogation",
    checks: [
      {
        id: "W01",
        question: "Whose interests does the general liability waiver protect?",
      },
      {
        id: "W02",
        question: "Does the waiver also apply to the commercial auto policy?",
      },
      {
        id: "W03",
        question: "Does the waiver extend to the excess or umbrella policy?",
      },
      {
        id: "W04",
        question: "Does the agreement expressly require a workers’ compensation waiver of subrogation?",
      },
      {
        id: "W05",
        question: "Do the waivers apply to every project during the policy term, as far as state law allows?",
      },
    ],
  },
  {
    name: "Insurers, timing and proof",
    checks: [
      {
        id: "P01",
        question: "Does the contract set an A.M. Best rating of A− or higher for every insurer?",
      },
      {
        id: "P02",
        question: "Must each carrier be qualified to do business in the state where work takes place?",
      },
      {
        id: "P03",
        question: "Can you review and approve both the insurer and the form of coverage?",
      },
      {
        id: "P04",
        question: "Who pays for the coverage, and when must it be in place?",
      },
      {
        id: "P05",
        question:
          "What insurance conditions does the agreement tie to payment? Ask your attorney how the applicable payment rules affect those terms.",
      },
      {
        id: "P06",
        question:
          "Must you receive a certificate showing coverage in force before the subcontractor starts each job?",
      },
      {
        id: "P07",
        question:
          "Do you get the additional insured endorsement before work starts, along with the certificate?",
      },
      {
        id: "P08",
        question: "Who checks that the subcontractor’s own subs have equivalent insurance before starting?",
      },
      {
        id: "P09",
        question: "If a crew starts before proof arrives, do all insurance duties still apply?",
      },
      {
        id: "P10",
        question:
          "Does the agreement require a policy provision for 30 days’ cancellation notice to the contractor? What exceptions apply?",
      },
      {
        id: "P11",
        question: "Does the notice requirement cover any change in coverage or only certain changes?",
      },
      {
        id: "P12",
        question:
          "What does the certificate say about notice, and what rights do the policy and endorsements actually grant?",
      },
      {
        id: "P13",
        question: "Can you promptly obtain the policies if you ask for them?",
      },
      {
        id: "P14",
        question:
          "Before releasing retainage, must you receive proof that all required coverage remains in force?",
      },
    ],
  },
  {
    name: "Duration and renewals",
    checks: [
      {
        id: "T01",
        question:
          "Does coverage last through both final completion and acceptance, including any longer work order term?",
      },
      {
        id: "T02",
        question:
          "What duration does the agreement specify for completed operations? Ask counsel how the applicable statute of repose affects that period.",
      },
      {
        id: "T03",
        question:
          "Does the period start at the later of substantial completion plus 90 days and final payment to the contractor?",
      },
      {
        id: "T04",
        question:
          "Does additional insured protection for completed work continue for the full required period?",
      },
      {
        id: "T05",
        question:
          "At final payment, what proof of continuing completed operations coverage must you receive?",
      },
      {
        id: "T06",
        question: "Who has to provide fresh proof each year after the project ends?",
      },
      {
        id: "T07",
        question: "If the contract ends early, which insurance and indemnity obligations continue?",
      },
    ],
  },
  {
    name: "Restrictions on the contractor’s general liability policy",
    checks: [
      {
        id: "X01",
        question:
          "Does the clause protect otherwise covered claims between insureds on the contractor’s policy?",
      },
      {
        id: "X02",
        question:
          "How does the clause address restrictions for damage to the contractor’s work involving a subcontractor?",
      },
      {
        id: "X03",
        question:
          "Does the agreement prohibit restrictions on bodily injury claims by people other than employees of the insured?",
      },
      {
        id: "X04",
        question:
          "Does the contractor’s policy preserve indemnity claims for employee injuries under the indemnity article?",
      },
      {
        id: "X05",
        question: "Does the contract prohibit prior work exclusions on the contractor’s policy?",
      },
      {
        id: "X06",
        question: "What does the contract say about restrictions on physical damage tied to prior injuries?",
      },
      {
        id: "X07",
        question:
          "For residential work, does the clause address exclusions for multifamily and other habitational projects?",
      },
      {
        id: "X08",
        question:
          "When a scope includes roofing, does the contract address roofing exclusions on the contractor’s policy?",
      },
      {
        id: "X09",
        question:
          "If the project uses EIFS or synthetic stucco, does the contract address exclusions for those finishes?",
      },
      {
        id: "X10",
        question:
          "Does the clause address earth movement and subsidence when the job involves those hazards?",
      },
      {
        id: "X11",
        question:
          "Does the clause cover explosion, collapse and underground hazards when the work involves them?",
      },
    ],
  },
  {
    name: "Defense, remedies and acknowledgment",
    checks: [
      {
        id: "R01",
        question:
          "What defense and indemnity must the insurance provide for injury or damage caused in whole or part by the subcontractor?",
      },
      {
        id: "R02",
        question:
          "If an insurer denies coverage, what separate defense or indemnity duties does the contract describe?",
      },
      {
        id: "R03",
        question:
          "Can employee benefit limits reduce the subcontractor’s indemnity obligation for claims against additional insureds?",
      },
      {
        id: "R04",
        question: "Does the agreement leave contractual liability independent of the available insurance?",
      },
      {
        id: "R05",
        question: "What happens under the agreement if required insurance expires or is never obtained?",
      },
      {
        id: "R06",
        question: "Does the agreement address replacement coverage and who would pay for it?",
      },
      {
        id: "R07",
        question:
          "What other remedies does the agreement describe? Which ones does your attorney consider available?",
      },
      {
        id: "R08",
        question:
          "Does the subcontractor confirm that its agent or broker received the insurance requirements?",
      },
      {
        id: "R09",
        question: "Must the subcontractor instruct its broker to arrange coverage that meets all the terms?",
      },
      {
        id: "R10",
        question: "Do both parties acknowledge that these provisions are a material term of the agreement?",
      },
    ],
  },
  {
    name: "Project documents",
    checks: [
      {
        id: "D01",
        question:
          "Which exhibits or incorporated documents can add insurance requirements to the base agreement?",
      },
      {
        id: "D02",
        question:
          "Can a signed work order change these requirements, and what controls if the terms conflict?",
      },
      {
        id: "D03",
        question: "How do insurance terms reach subcontractors and suppliers when relevant to their scope?",
      },
    ],
  },
];
