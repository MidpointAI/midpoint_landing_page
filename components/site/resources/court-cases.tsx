export type CourtCase = {
  id: string;
  /** 1 Agreements, 2 Water damage, 3 Who’s covered, 4 Owner disputes */
  topic: number;
  title: string;
  place: string;
  body: React.ReactNode;
};

export const courtCases: CourtCase[] = [
  {
    id: "ml-timing",
    topic: 1,
    title: "The order was dated before the fall. Both sides signed later.",
    place: "New York · 2010",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A man said he fell through a sidewalk cellar door during a Manhattan renovation. The construction
            manager wanted the subcontractor’s insurer to pay for its defense.
          </p>
        </div>
        <p>Here’s the timeline from 2003.</p>
        <div className="mg-time" aria-label="Timeline in 2003">
          <div>
            June 26<span>Order dated</span>
          </div>
          <div>
            June 27<span>Date of alleged fall</span>
          </div>
          <div>
            July 9<span>Manager signs</span>
          </div>
          <div>
            July 23<span>Trade signs</span>
          </div>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The subcontractor’s insurer didn’t have to defend the manager or pay damages on its behalf. The
            policy required the agreement to be in place before the injury. The unsigned order and partial
            work didn’t meet that test.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Save the actual signature dates. Compare them with the deadline in the policy. The date typed at
            the top of a purchase order may tell only part of the story.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.nycourts.gov/reporter/3dseries/2010/2010_01906.htm"
          >
            Burlington v. Utica First · N.Y. App. Div. 2010 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.hurwitzfine.com/news/coverage-pointers-volume-xi-no-19"
          >
            Hurwitz Fine · Case commentary <span aria-hidden="true">↗</span>
          </a>
        </div>
        <details className="mg-more">
          <summary>
            Does a written agreement always need a signature?
            <span className="mg-plus" aria-hidden="true"></span>
          </summary>
          <div>
            <p>
              It depends on the wording and state law. In another New York case, the order had no signature
              lines. The trade accepted it by starting work. The court rejected the argument that a missing
              signature alone ruled out protection.
            </p>
            <p>
              In Arizona, letters and replies were enough to keep KB Home’s request for coverage alive. That
              ruling left the final answer open.
            </p>
            <div className="mg-links">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.nycourts.gov/reporter/3dseries/2016/2016_08313.htm"
              >
                Zurich v. Endurance · 2016 <span aria-hidden="true">↗</span>
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.azcourts.gov/Portals/0/OpinionFiles/Div1/2014/1%20CA-CV%2012-0681.pdf#page=3"
              >
                KB Home Tucson · ¶¶ 16–20 <span aria-hidden="true">↗</span>
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.azapp.com/blog/kb-home-tucson-inc-v-charter-oak-fire-ins-co-11-25-2014/"
              >
                Osborn Maledon · Analysis <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p>
              One Oregon case quotes a policy with two deadlines. The certificate had to arrive before work
              began. The parties had to sign the agreement before the event that led to the claim. Your policy
              may use other dates.
            </p>
            <div className="mg-links">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.govinfo.gov/content/pkg/USCOURTS-ord-3_21-cv-00502/pdf/USCOURTS-ord-3_21-cv-00502-1.pdf#page=2"
              >
                Read the two deadlines · Waterside, p. 2 <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </details>
      </>
    ),
  },
  {
    id: "ml-stairs",
    topic: 1,
    title: "Five years after the deck was built, the stairs gave way",
    place: "New Hampshire · 2022",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            In 2012 a builder hired a deck installer by word of mouth. In 2017 the stairs pulled away and a
            visiting plumber fell about ten feet.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The builder’s policy in effect when the plumber fell required a written agreement. The insurer
            didn’t have to defend the builder or pay damages, even on claims about how the builder hired and
            supervised the installer.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Get the agreement in writing before work. Keep it after the job ends and ask how renewal terms
            affect past projects.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://cases.justia.com/new-hampshire/supreme-court/2022-2021-0280.pdf?ts=1651064688#page=2"
          >
            Cincinnati v. Best Way Homes · pp. 2–3, 6–9 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.bernsteinshur.com/insights-events/case-study-dotting-the-is-and-crossing-ts-on-contracts-saves-big-costs-down-the-road/"
          >
            Bernstein Shur · Case study <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-drywall",
    topic: 1,
    title: "The agent sent a form. Nobody could find a signed copy.",
    place: "Arizona · 2008",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A Sedona drywall contractor hired another company to do the installation. An agent sent a form
            asking that company to take responsibility for certain losses. No signed copy surfaced.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The contractor also lacked the required insurance certificate and protection under the installer’s
            policy. Its own insurer didn’t have to defend it or pay damages for that work.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Find out who will actually install the drywall. Keep the request open until someone checks the
            returned agreement and the insurance documents.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.govinfo.gov/content/pkg/USCOURTS-azd-3_06-cv-02473/pdf/USCOURTS-azd-3_06-cv-02473-0.pdf#page=4"
          >
            Mt. Hawley v. Total Building Systems · pp. 4–5, 17–18 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-trades",
    topic: 1,
    title: "Eight of 13 trades fell short on a contract requirement",
    place: "California · 2009",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A homeowner reported leaks around the roof, windows and walls. For eight trades, the builder
            didn’t meet its policy’s requirement for a written promise to cover certain losses. Two
            certificates also showed a different type of insurance than required.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The appeals court upheld how the cost was split between insurers. Two insurers contributed $1.1
            million toward the $2.2 million settlement. That figure does not tell us what the builder paid.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Review each trade separately. Ask your broker whether the policy must cover events that happen
            during the policy year or claims first made during that year.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://law.justia.com/cases/california/court-of-appeal/2009/b207878/"
          >
            North American Capacity v. Claremont · 177 Cal.App.4th 272 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.hogefenton.com/news-events/contractors-warranty-endorsement-requires-action/"
          >
            Hoge Fenton · Analysis <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-stucco",
    topic: 1,
    title: "A signed agreement helped the builder get a defense",
    place: "New York · 2023",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            Before a worker fell from a roof, a stucco subcontractor agreed in writing that its insurer would
            protect the builder first.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The subcontractor’s insurer had to take the lead in defending the builder. The court relied on the
            written agreement, the policy and a possible link between the fall and the stucco work. Who would
            pay damages was a separate question.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Keep the signed agreement, the insurance page that backs it up and the work dates together. They
            can help your broker ask the right insurer to defend you.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.govinfo.gov/content/pkg/USCOURTS-nyed-1_21-cv-04125/pdf/USCOURTS-nyed-1_21-cv-04125-0.pdf#page=3"
          >
            Certain Underwriters v. Travelers · pp. 3–4, 7–8, 15–16 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-plumber",
    topic: 2,
    title: "The plumber’s certificate named the builder. Was that enough?",
    place: "Louisiana · 2008",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            Residents reported mold in an apartment. The plumber’s insurance certificates named the builder,
            but the subcontract didn’t include the written promise the policy required.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The plumber’s insurer didn’t have to defend the builder under this part of the policy. It only
            covered work still underway. The plumber had already finished work in that apartment.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Ask for the actual policy pages showing when you’re protected. Check work in progress and work
            already finished separately.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.govinfo.gov/content/pkg/USCOURTS-laed-2_05-cv-00370/pdf/USCOURTS-laed-2_05-cv-00370-0.pdf#page=23"
          >
            Jenkins v. Slidella · Order 250, pp. 23–28 <span aria-hidden="true">↗</span>
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://www.azleg.gov/ars/20/00443-03.htm">
            Separate Arizona rule for certificates · § 20-443.03 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-bills",
    topic: 2,
    title: "The electrician bought less protection than the contract called for",
    place: "New York · 2024",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            An owner sued the construction manager, electrician and plumber. The electrician had bought less
            protection for the manager than the contract promised. The manager paid lawyers until the insurer
            stepped in.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The electrician broke its agreement and was responsible for qualifying defense costs the manager
            had already incurred.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Ask your broker to compare the promised protection with what the insurer issued. Resolve any
            differences before the trade starts.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.nycourts.gov/reporter/3dseries/2024/2024_06112.htm"
          >
            99 Wall Development v. Consigli · 233 A.D.3d 424 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.hurwitzfine.com/news/coverage-pointers-volume-xxvi-no-13"
          >
            Hurwitz Fine · Case analysis <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-faucet",
    topic: 2,
    title: "A kitchen faucet ran overnight and flooded the house",
    place: "Massachusetts · 2021",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            An open pot filler over a stove ran overnight, damaging a Massachusetts home. The homeowners’
            insurer sued the builder and the plumber. This case concerns a different home from the one in the
            closing-day story.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The parties agreed to dismiss the claim against the builder. The judge left the question of the
            plumber’s fault for a later stage. This decision didn’t establish who caused the damage.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Have the field team test fixtures and check shutoffs before leaving. Save the test results, photos
            and the name of the installer alongside the job records.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.casemine.com/judgement/us/615ee70e4653d02c24c74663"
          >
            Chubb National v. BST Plumbing · §§ III–V via CaseMine <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.epa.gov/system/files/documents/2023-08/ws-homes-TRM-1-FreeofLeaksTechSheet.pdf"
          >
            EPA · Fixture checks <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-condos",
    topic: 2,
    title: "Condo owners reported leaks. Was it the parts or the installation?",
    place: "Arizona · 2019",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            Owners and their association blamed both plumbing parts and installation work. The builder agreed
            to a $3.25 million settlement.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The appeals court reversed a ruling that the manufacturer had to repay the builder under a
            particular Arizona law. The builder didn’t qualify as a seller under that law. The settlement
            doesn’t show what insurance paid.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Keep product details, installer agreements and inspection results by unit. This Arizona decision
            illustrates one dispute and does not bind other courts.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.azcourts.gov/Portals/0/OpinionFiles/Div1/2019/CV%2018-0249.pdf#page=2"
          >
            Okland Construction v. Zurn · Memo., ¶¶ 2–6, 18–21 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-excavation",
    topic: 3,
    title: "The construction manager was named on a sample certificate",
    place: "New York · 2018",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            After excavation allegedly damaged a neighboring foundation, the manager asked the contractor’s
            insurer for protection. The owner had required it, and a sample certificate named the manager.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The words “with whom” meant the manager needed its own written contract with the contractor. It
            didn’t have one, so it didn’t qualify under that policy.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Write down who signed with whom. Ask your broker to check each company that needs protection
            against the actual wording.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.nycourts.gov/ctappS/Decisions/2018/Mar18/22opn18-Decision.pdf#page=2"
          >
            Gilbane v. St. Paul · pp. 2–5 <span aria-hidden="true">↗</span>
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://cmg.law/print.php?ID=631#page=1">
            Attorney analysis · Direct contract <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-owner",
    topic: 3,
    title: "An owner had no direct contract with the mason. Who paid for the defense?",
    place: "New York · 2025",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            After a stairway fall, the owner asked the masonry subcontractor’s insurer to help. The owner
            hadn’t signed directly with the mason, but the subcontract required protection for the owner.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The court ordered the mason’s insurer to reimburse defense costs and provide coverage first,
            without asking the owner’s policy to share the bill. It was too early to decide who would pay
            damages.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Keep the full chain of agreements. Ask whether the wording protects the owner and manager even if
            they didn’t sign directly with the trade.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.nycourts.gov/REPORTER/3dseries/2025/2025_02548.htm"
          >
            Catlin v. Colony · 2025 NY Slip Op 02548 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.nycourts.gov/reporter/3dseries/2023/2023_06440.htm"
          >
            Gamez · Underlying action <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-theater",
    topic: 3,
    title: "A theater needed a new roof. Who would pay for it?",
    place: "Arizona · 2016",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            The builder was covered for some claims under the roofer’s policy. Here the builder sought only
            the cost of replacing the roof the roofer had installed.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The policy excluded the cost of replacing the roofer’s own work. An exception for work done by a
            company the roofer hired didn’t help because the roofer installed the roof itself.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Keep the warranty. Separate the cost of fixing the roof from damage to the building below it. Ask
            your broker about both before hiring the roofer.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.azcourts.gov/Portals/0/OpinionFiles/Div1/2016/1CA-CV15-0375.pdf#page=2"
          >
            Double AA Builders v. Preferred · ¶¶ 1–4, 12–15 <span aria-hidden="true">↗</span>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.azapp.com/blog/double-aa-builders-ltd-v-preferred-contractors-ins-co-llc-12-30-2016/"
          >
            Osborn Maledon · Analysis <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-framer",
    topic: 3,
    title: "A framer fell about 20 feet. Did the builder’s insurance apply?",
    place: "Pennsylvania · 2023",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A subcontractor’s employee fell while framing interior walls. The builder asked its own insurer to
            defend the lawsuit.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The policy excluded injuries to workers employed by subcontractors. The insurer didn’t have to
            defend the builder or pay damages in that suit. A signed agreement couldn’t remove this
            restriction.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Ask your broker about injuries to subcontractor employees before buying coverage. The field team
            is still responsible for safe work practices.
          </p>
        </div>
        <div className="mg-links">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.govinfo.gov/content/pkg/USCOURTS-paed-2_22-cv-03205/pdf/USCOURTS-paed-2_22-cv-03205-0.pdf#page=20"
          >
            Scottsdale v. New Century Builders · pp. 1–2, 18–20 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-lofts",
    topic: 4,
    title: "Can a buyer sue a builder they never hired?",
    place: "Arizona · 2008",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A developer hired a contractor to convert a building into condos. After the developer sold the
            units, the owners’ association claimed the work was defective.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            Arizona’s highest court let the association pursue a claim about workmanship and whether the homes
            were fit to live in. The lack of a direct agreement with the builder didn’t end the case. The
            court didn’t decide who was at fault.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Save the developer’s instructions, the work assigned to each trade and the repair history for each
            unit. Keep the records even after the homes change hands.
          </p>
        </div>
        <div className="mg-links">
          <a
            href="https://www.azcourts.gov/Portals/0/OpinionFiles/Supreme/2008/CV-07-0416-91274.PDF#page=3"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Lofts at Fillmore v. Reliance · Arizona Supreme Court <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-stratton",
    topic: 4,
    title: "The developer sued the builder. The builder turned to the roofer.",
    place: "Vermont · 2015",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            A condominium owner and developer sought the cost of roof repairs from the general contractor. The
            contractor brought its roofer into the case.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The jury found the builder broke its contract and warranty. It also found the roofer had to
            reimburse the builder under the subcontract. The state supreme court left that result in place.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Keep the roofing scope, warranty, inspection notes and signed agreement together. A trade’s
            promise to repay you and an insurer’s promise to cover you are separate questions.
          </p>
        </div>
        <div className="mg-links">
          <a
            href="https://law.justia.com/cases/vermont/supreme-court/2015/2013-336.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Stratton · Vermont Supreme Court, 2015 VT 69 <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
  {
    id: "ml-lake-hills",
    topic: 4,
    title: "The project ran late. Were bad plans or bad work to blame?",
    place: "Washington · 2021",
    body: (
      <>
        <div className="mg-field">
          <b>What happened</b>
          <p>
            An owner reported defects, including cracks in a parking garage, and said construction ran behind
            schedule. The builder blamed the plans and said it was owed money.
          </p>
        </div>
        <div className="mg-field">
          <b>What the court decided</b>
          <p>
            The jury awarded the owner damages for six of the eight areas of work it challenged. The jury also
            assigned most of the delay days to the owner. Defects and delays had different answers on the same
            job.
          </p>
        </div>
        <div className="mg-field">
          <b>On your next job</b>
          <p>
            Save each set of plans with its issue date. Document which crews had to wait, the reason and the
            effect on each milestone.
          </p>
        </div>
        <div className="mg-links">
          <a
            href="https://www.courts.wa.gov/opinions/pdf/991197.pdf#page=6"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lake Hills v. Rushforth · Washington Supreme Court, pp. 6–7 <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://www.bradley.com/-/media/files/insights/publications/2021/03/sup-materialsthe-claim-process--concurrent-delays-understanding-the-impact-on-delay-claims-mar-2021.pdf#page=2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bradley · When delays overlap <span aria-hidden="true">↗</span>
          </a>
        </div>
      </>
    ),
  },
];
