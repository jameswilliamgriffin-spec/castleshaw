// Courses and holiday clubs: for young people, families and outdoor leaders.
import { PageTop, Band, SectionHead, Intro, Split, Ticks, TileLinks, ActivityList, Gallery, Quote, Quotes, Callout, CtaBand, Btn, TBC, img } from '../ui/inner/blocks'
import { href, FACEBOOK, EMAIL, PHONE, PHONE_HREF } from '../data'

// Free Holiday Activities and Food (HAF) clubs are booked through eequ.
const HAF_BOOKING = 'https://eequ.org/book/winter-haf-at-the-castleshaw-centre-with-castleshaw-centre-38062'

const cc = (k) => href(`courses-and-clubs/${k}/`)

/* ------------------------------------------------------------------ hub */
export function Hub({ path }) {
  return (
    <>
      <PageTop
        path={path}
        tone="sage"
        title="Courses and holiday clubs"
        lead="Holiday clubs for Oldham children, summer activity courses for young people, and outdoor awards for young people and leaders."
        image={{ slot: 'courses-hub-hero' }}
      />
      <Band>
        <SectionHead eyebrow="Courses and clubs" title="What we run" />
        <TileLinks items={[
          { title: 'Holiday clubs', href: cc('holiday-clubs'), img: img('club-smiles'), text: 'Free Holiday Activities and Food clubs for eligible Oldham families, and a paid summer club. For ages 9 to 12.' },
          { title: 'Activity courses', href: cc('activity-courses'), img: img('course-wall'), text: 'Short summer courses in canoeing, kayaking, climbing and more.' },
          { title: 'Outdoor awards and DofE', href: cc('outdoor-awards'), img: img('award-dofe-walk'), text: 'Duke of Edinburgh expeditions, paddlesport awards and leader training.' },
        ]} />
      </Band>
      <Band tone="paper">
        <SectionHead title="What parents say" />
        <Quotes items={[
          { text: 'Best day ever!', by: 'A parent, after the Summer Holiday Club' },
          { text: 'Thank you for taking our daughter on a wonderful kayaking adventure. These photos are truly super.', by: 'A parent, after the Summer Holiday Club' },
        ]} />
      </Band>
      <CtaBand title="Ask about courses and clubs" text={<>To see dates and book a free Holiday Activities and Food club, <a href={HAF_BOOKING} rel="noopener">book on eequ</a>. For all other dates, places and booking forms, contact our office.</>} />
    </>
  )
}

/* ------------------------------------------------------------------ holiday clubs */
export function Clubs({ path }) {
  return (
    <>
      <PageTop
        path={path}
        title="Holiday clubs"
        lead="Days outdoors in the school holidays: artificial caving, canoeing, kayaking, climbing, soft archery, bushcraft and orienteering."
        image={{ src: img('club-group'), alt: 'A group of children in helmets and buoyancy aids grinning up at the camera' }}
        actions={<a className="ib ib-ink" href={FACEBOOK} rel="noopener">Updates on Facebook</a>}
      />
      <Band>
        <SectionHead eyebrow="Holiday clubs" title="Two kinds of club" />
        <div className="cols cols-2">
          <div className="icard">
            <h3>Holiday Activities and Food (HAF)</h3>
            <p>A fully funded programme for Oldham children who receive benefits-related free school meals. Activities, a healthy meal, and nothing to pay.</p>
            <p><strong>Ages 9 to 12.</strong></p>
            <p>For dates and to book a place, <a href={HAF_BOOKING} rel="noopener">book on eequ</a>.</p>
          </div>
          <div className="icard">
            <h3>Summer holiday club</h3>
            <p>A paid club during the school summer holidays, open to all.</p>
            <p><strong>Ages 9 to 12.</strong></p>
            <p>To book, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or ring <a href={PHONE_HREF}>{PHONE}</a>. Contact us for dates and prices.</p>
          </div>
        </div>
      </Band>
      <Band tone="sky">
        <SectionHead title="Gallery" />
        <Gallery images={[
          { src: img('club-archery'), alt: 'Children trying archery on the field' },
          { src: img('club-girls'), alt: 'Children smiling on the hillside during a club day' },
          { src: img('club-smiles'), alt: 'Children laughing during an activity' },
          { src: img('water-kayak-kids'), alt: 'Children paddling sit-on-top kayaks' },
          { src: img('bushcraft-fire'), alt: 'Toasting marshmallows over a small fire' },
        ]} />
      </Band>
      <Band tone="ink" backdrop="courses-clubs-quote">
        <SectionHead title="What parents say" />
        <Quote big text="Best day ever!" by="A parent, after the Summer Holiday Club" />
      </Band>
      <Band>
        <SectionHead title="Club dates" />
        <Callout title="Stay up to date" tone="sky">
          <p>We post club dates and places on our <a href={FACEBOOK} rel="noopener">Facebook page</a> first.</p>
        </Callout>
      </Band>
      <CtaBand title="Ask about holiday clubs" />
    </>
  )
}

/* ------------------------------------------------------------------ activity courses */
export function ActivityCourses({ path }) {
  return (
    <>
      <PageTop
        path={path}
        title="Activity courses"
        lead="Short courses in the summer holidays for young people who want more than a taster: usually canoeing and kayaking, or climbing."
        image={{ src: img('course-caving'), alt: 'Three young cavers in helmets and red overalls grinning in the cave' }}
      />
      <Band>
        <SectionHead eyebrow="Activity courses" title="What you can do" />
        <ActivityList items={[
          { name: 'Canoeing and kayaking', img: img('water-canoe-pair'), text: 'Building skills over several sessions, on calm water and beyond.' },
          { name: 'Climbing', img: img('course-wall'), text: 'On the climbing tower and local crags.' },
          { name: 'And more', img: img('land-orienteer'), text: 'Some courses also include orienteering, problem solving activities or artificial caving.' },
        ]} />
      </Band>
      <Band tone="sky">
        <Intro heading="Dates and booking">
          <p>Courses are booked on a first come, first served basis. Age restrictions may apply to some courses. For more information and a booking form, contact our office.</p>
          <TBC block>2026 course dates, ages and prices.</TBC>
        </Intro>
      </Band>
      <Band>
        <SectionHead title="Groups and what to bring" />
        <div className="cols cols-2">
          <Callout title="A course for your group">
            <p>If you are part of a group and would like a course organised just for you, contact the office for a quotation.</p>
          </Callout>
          <Callout title="What to bring" tone="sky">
            <p>Old clothes, a warm layer, a full change of clothes and a towel. <a href={href('activities/plan-your-visit/') + '#what-to-bring'}>Full kit lists</a></p>
          </Callout>
        </div>
      </Band>
      <CtaBand title="Ask for a booking form" />
    </>
  )
}

/* ------------------------------------------------------------------ outdoor awards */
export function Awards({ path }) {
  return (
    <>
      <PageTop
        path={path}
        title="Outdoor awards and DofE"
        lead="Duke of Edinburgh expedition support, paddlesport and climbing awards for young people, and leader training for adults."
        image={{ src: img('award-dofe-group'), alt: 'A Duke of Edinburgh group with rucksacks checking their route' }}
      />
      <Band id="dofe">
        <Split image={{ src: img('award-dofe-camp'), alt: 'Young people pitching tents on the camping field' }} heading="The Duke of Edinburgh's Award">
          <p>The Award is popular with schools and youth groups across Oldham, but running the expedition section can be a challenge for supervising staff. We can help in several ways.</p>
          <Ticks items={[
            <><strong>Expedition training packages.</strong> Usually a number of weekends, residential or not, leading to an assessed expedition.</>,
            <><strong>Training for group leaders</strong> in navigation, hill skills and campcraft, leading to nationally recognised awards.</>,
            <><strong>Expedition support.</strong> Qualified staff from an AALA-licensed provider to help supervise groups on practice and qualifying expeditions.</>,
            <><strong>A training base.</strong> Groups use the centre and camping field for expedition training, in and out of season.</>,
          ]} />
          <p>Many of our activities, such as kayaking and climbing, can count towards the Physical section, and our summer residentials can count towards the Residential section.</p>
        </Split>
      </Band>
      <Band tone="sky" id="young-people">
        <Intro heading="Awards for young people">
          <p>Activities at Castleshaw can lead to nationally recognised awards and support school qualifications.</p>
        </Intro>
        <div className="cols cols-3">
          <div className="icard"><h3>Paddlesport and climbing</h3><Ticks items={['Paddle UK Paddle Start, Discover and Explore awards', 'NICAS climbing awards']} /></div>
          <div className="icard"><h3>GCSE PE</h3><p>Practical performance in canoeing, climbing, kayaking, mountain biking, orienteering and trekking.</p></div>
          <div className="icard"><h3>BTEC and AQA</h3><Ticks items={['BTEC Level 3 Sport and Outdoor Activities (2019): units C4, D4, 24, 25, 26 and 27', 'BTEC Level 2 Preparation for Public Services (2019): units 4 and 6', 'AQA Unit Awards']} /></div>
        </div>
      </Band>
      <Band id="leaders">
        <Intro heading="Training for leaders">
          <p>Some courses are open to all, while others need particular experience or registration with a national governing body first.</p>
          <Ticks cols items={['First aid', 'Oldham Countryside Leader Award assessment', 'Paddle UK Paddlesport Safety and Rescue', 'Outdoor Learning Cards training', 'MiDAS minibus assessments']} />
          <p>Training for school staff on planning and approving visits is part of our <a href={href('advice-and-guidance/training/')}>educational visits advice service</a>.</p>
          <p>Get in touch for dates and prices.</p>
        </Intro>
      </Band>
      <Band tone="sage" id="gallery">
        <SectionHead title="Gallery" />
        <Gallery images={[
          { src: img('award-kayak'), alt: 'An instructor with young paddlers in a kayak' },
          { src: img('award-bikes'), alt: 'Riders with mountain bikes ready to set off' },
          { src: img('award-dofe-walk'), alt: 'A walker on a moorland path below the hills' },
          { src: img('sec-climb'), alt: 'A student climbing on a crag' },
        ]} />
      </Band>
      <CtaBand title="Plan your award training" />
    </>
  )
}
