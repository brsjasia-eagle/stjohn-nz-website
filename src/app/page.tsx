import type { Metadata } from "next";
import { ButtonLink, CardGrid, EditorialCard, PageHero, Quote, ReviewNotice, Section, Split, TextLink } from "@/components/editorial";
import { CommunityPhoto } from "@/components/community-photo";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Come and see",
  description: "A Catholic religious community of brothers living prayer, fraternity, study and mission in New Zealand.",
  path: "/",
});

const rhythm = [
  {
    title: "Silent prayer and Lauds",
    description:
      "The day begins by silent prayer together with the eucharistic presence. It is followed by community singing of the Lauds.",
  },
  {
    title: "Mass",
    description:
      "Daily celebration of the Eucharist is considered as the summit and a scenter of our day.",
  },
  {
    title: "Study, mission and responsibility",
    description:
      "We set time apart every day for studies.  Most of our day is given to the service of our missions and for household tasks.",
  },
  {
    title: "Meals and recreation",
    description:
      "We give importance of having some meals together as a way to share and live brotherhood. Every week we keep times for recreations and relaxing together.",
  },
  {
    title: "Adoration",
    description:
      "The day returns to Christ in thanksgiving, prayers and intercession.",
  },
  {
    title: "Evening time",
    description:
      "Readings, solitude or a good dinner together usually close the day of the brothers.",
  }
] as const;

export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="Community of St. John · New Zealand"
        title="Come and see."
        media={<CommunityPhoto subject="conversation" eager sizes="(max-width: 736px) 90vw, (max-width: 1024px) 30vw, 38vw" />}
        intro={
          <>
            <p>Following Christ in the footsteps of <b>Saint John, the beloved disciple, </b>
            we are a community in New Zealand of Catholic brothers and priests seeking to live this vocation through <b>prayer</b>, <b>fraternity</b>, <b>study</b> and <b>mission</b>. 
           </p>
            
          </>
        }
        actions={<><ButtonLink href="/our-life">Explore our life</ButtonLink><TextLink href="/vocations">Could Christ be calling you?</TextLink></>}
      />

      <Section eyebrow="Prayer · Fraternity · Truth · Mission" title="One life, held together in Christ" tone="paper">
        <p className="lead">Prayer, fraternity, study and mission are not separate realities in our life, but our way to live our religious consecration to God at the service of Church's evangelization. </p>
        <CardGrid columns={4}>
          <EditorialCard number="01" title="Prayer"><p>Christ is the source from whom everything flows and He wants us to remain with Him. Through silent prayer, the celebration of Eucharist and Adoration of the Blessed Sacrament, the Divine Office and <em>lectio divina</em>, we seek to answer His desire. These daily encounters with Christ shape our heart, our fraternity and our mission.</p></EditorialCard>
          <EditorialCard number="02" title="Fraternity"><p>Jesus asks His disciples to love one another in following His example. We want to keep His word and choose to follow Christ as brothers, sharing prayers, meals, services, recreation and missions.</p></EditorialCard>
          <EditorialCard number="03" title="Truth"><p>Search for the truth is for us our way to consecrate ourselves to God. It takes the form of listening to God in our life, permanent formation and entering into a dialogue with people of our time. In a particular way, we study philosophy and theology to form the intelligence for contemplation, discernment and mission.</p></EditorialCard>
          <EditorialCard number="04" title="Mission"><p>The risen Christ wants his disciples to continue His mission. Our whole life is at the service of His will. Thus, we preach, teach, accompany, give retreats and share in the mission of the local Church.</p></EditorialCard>
        </CardGrid>
        <div className="actions"><TextLink href="/our-life">Discover the whole life</TextLink></div>
      </Section>

      <Section eyebrow="The beloved disciple" tone="ivory">
        <Split>
          <CommunityPhoto subject="adoration" />
          <div className="split-copy">
            <h2>Following Christ with Saint John</h2>
            <p>Saint John heard the witness to Jesus, followed Him, and asked, “Where do you live?” Jesus replied, “Come and see.”</p>
            <p>We recognized in us the attraction to live this particular vocation: to remain with Christ, to receive His friendship, to search for the truth, to live as brothers, to stand with Him at the Cross, to receive Mary as John did, and to bear witness to the risen Lord.
            For us, Saint John is not simply a patron or an inspiration from the past. His gift of being the beloved disciple that we are to share, opens to us a way of following Christ: contemplative and apostolic, rooted in friendship with Jesus and given in service to others.</p>
            <TextLink href="/our-life#saint-john">Following the beloved disciple</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="At Stella Maris Priory" title="Real brothers. A real rhythm of life." tone="blue">
        <Split>
          <div className="split-copy">
            <p className="lead">Our daily rhythm has a regular shape, but it is not rigid. Apostolic responsibilities, parish ministry and particular community needs mean that some parts of the day vary.</p>
            <div className="actions"><ButtonLink href="/in-new-zealand/meet-the-brothers">Meet the brothers</ButtonLink><TextLink href="/in-new-zealand/pray-with-us">Pray with us</TextLink></div>
          </div>
          <div>
            <ul className="rhythm-summary">
              {rhythm.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
            <TextLink href="/our-life#daily-rhythm">An ordinary day</TextLink>
          </div>
        </Split>
      </Section>

      <Section eyebrow="The three wisdoms" title="Faith is not afraid of questions." tone="paper">
        <Split>
        <CommunityPhoto subject="reading" />
        <div>
        <p className="lead">
        We consider the <b>human and Christian formation of the whole person</b> to be a key part of our mission. At the same time, the charism of Saint John has a particular focus on the search for wisdom: 
        the wisdom that John received as he rested on the heart of Jesus at the Last Supper; the wisdom that grows through meditation on Scripture and the study of theology; and even the wisdom that human intelligence is capable of discovering.
        </p>
        <div className="wisdom-summary">
          <EditorialCard title="Philosophical"><p>Asks what is true about reality and the human person.</p></EditorialCard>
          <EditorialCard title="Theological"><p>Listens to what God has revealed and seeks to understand it through faith.</p></EditorialCard>
          <EditorialCard title="Mystical wisdom"><p>Opens us to the life of Christ from prayer, contemplation and charity.</p></EditorialCard>
        </div>
        <div className="actions"><TextLink href="/our-life#study">Why we study</TextLink></div>
        </div>
        </Split>
      </Section>

      <Section eyebrow="Mission in New Zealand" title="Rooted here. Sent for others." tone="ivory">
        <p className="lead">We are in New Zealand to serve the local Church, especially by responding to the spiritual thirst of the people we encounter. Our mission flows from our life as Brothers: <b>prayer</b>, <b>fraternity</b> and the search for <b>truth and wisdom</b>. Without these, we cannot give the best of ourselves or bear the fruit that the Church entrusts to us.</p>
        <CardGrid columns={4}>
          <EditorialCard title="Preach"><p>Preaching the Gospel through homilies, retreats, parish missions and evangelization.</p></EditorialCard>
          <EditorialCard title="Form"><p>Offering formation in philosophy, theology and the Christian life, helping people grow in wisdom and faith.</p></EditorialCard>
          <EditorialCard title="Accompany"><p>Walking alongside people through spiritual accompaniment, young adult and university ministry, helping them grow in friendship with Christ and discern His call.</p></EditorialCard>
          <EditorialCard title="Serve"><p>Serving the local Church through parish ministry, the celebration of the sacraments and the pastoral responsibilities entrusted to the Brothers.</p></EditorialCard>
        </CardGrid>
        <div className="actions"><TextLink href="/in-new-zealand">Our mission in New Zealand</TextLink></div>
      </Section>

      <Section eyebrow="Truth and renewal" title="A history we do not hide" tone="charcoal" className="history-section">
        <ReviewNotice>This sensitive public wording remains subject to safeguarding, ecclesiastical and legal review. It is included only in this unindexed sandbox build.</ReviewNotice>
        <div className="history-body">
          <p className="lead">Our history includes abuse and serious institutional failures.</p>
          <div className="history-detail">
            <p>Our founder, Fr Marie-Dominique Philippe, committed serious sexual and spiritual abuse. Other members of the Community also committed abuse, and the Community has acknowledged failures in its institutions and formation that contributed to harm.</p>
            <p>Anyone considering our Community has a right to know this history, the harm suffered by victims, what has been acknowledged, and the reforms that continue today.</p>
            <p>Reform does not erase the past, and we do not claim that it is complete.</p>
            <div className="actions"><ButtonLink href="/our-story">Our history, truth and renewal</ButtonLink><TextLink href="/safeguarding">Safeguarding and reporting</TextLink></div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Vocations" title="Could Christ be calling you to be a Brother of Saint John?" tone="paper" className="vocation-cta">
        <Split>
          <div className="split-copy">
            <Quote>Only you can answer this question, in a personal dialogue with Jesus.</Quote>
          </div>
          <div className="split-copy">
            <p>God knows our lives, and He has sown in each of us the seed of His grace. As in the parable, we often recognize what God has planted only as it begins to grow. Discernment of a vocation is therefore a gradual journey: learning to recognize, little by little, God’s work within us and discovering where He is calling us. “You will know them by their fruits,” says Jesus.</p>
            <p>If you desire to begin this journey, come and see us in Christchurch, New Zealand. If you live too far away, we can also meet with you online.</p>
            <div className="actions"><ButtonLink href="/vocations#start-a-conversation">Start a conversation</ButtonLink>
            {/* <TextLink href="/vocations#discernment">How discernment works</TextLink> */}
            </div>
          </div>
        </Split>
      </Section>
    </>
  );
}
