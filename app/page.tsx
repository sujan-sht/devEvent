import ExploreBtn from "@/components/ExploreBtn"
import EventCard from "@/components/EventCard"

const events = [
  {
    "image": "/images/event1.png",
    "title": "DevEvent Hackathon 2024",
    "slug": "devevent-hackathon-2024",
    "location": "San Francisco, CA",
    "date": "March 15-17, 2024",
    "time": "9:00 AM - 6:00 PM"
  },
  {
    "image": "/images/event2.png",
    "title": "AI & Innovation Summit",
    "slug": "ai-innovation-summit",
    "location": "New York, NY",
    "date": "April 5, 2024",
    "time": "10:00 AM - 5:00 PM"
  },
  {
    "image": "/images/event3.png",
    "title": "Global Tech Expo 2024",
    "slug": "global-tech-expo-2024",
    "location": "Berlin, Germany",
    "date": "May 22-24, 2024",
    "time": "8:30 AM - 4:00 PM"
  },
  {
    "image": "/images/event4.png",
    "title": "Frontend Masters Conference",
    "slug": "frontend-masters-conference",
    "location": "Toronto, Canada",
    "date": "June 10, 2024",
    "time": "9:00 AM - 7:00 PM"
  },
  {
    "image": "/images/event5.png",
    "title": "Laravel World Meetup",
    "slug": "laravel-world-meetup",
    "location": "Amsterdam, Netherlands",
    "date": "July 18, 2024",
    "time": "1:00 PM - 8:00 PM"
  },
  {
    "image": "/images/event6.png",
    "title": "Cloud Computing Expo",
    "slug": "cloud-computing-expo",
    "location": "Singapore",
    "date": "August 2-3, 2024",
    "time": "10:00 AM - 6:00 PM"
  },
  // {
  //   "image": "/images/event7.png",
  //   "title": "UI/UX Design Festival",
  //   "slug": "ui-ux-design-festival",
  //   "location": "Los Angeles, CA",
  //   "date": "September 14, 2024",
  //   "time": "11:00 AM - 5:30 PM"
  // },
  // {
  //   "image": "/images/event8.png",
  //   "title": "Cybersecurity Week 2024",
  //   "slug": "cybersecurity-week-2024",
  //   "location": "London, UK",
  //   "date": "October 7-11, 2024",
  //   "time": "9:00 AM - 4:00 PM"
  // },
  // {
  //   "image": "/images/event9.png",
  //   "title": "Blockchain Developers Summit",
  //   "slug": "blockchain-developers-summit",
  //   "location": "Dubai, UAE",
  //   "date": "November 20-21, 2024",
  //   "time": "10:00 AM - 7:00 PM"
  // },
  // {
  //   "image": "/images/event10.png",
  //   "title": "Future of Web Conference",
  //   "slug": "future-of-web-conference",
  //   "location": "Tokyo, Japan",
  //   "date": "December 5, 2024",
  //   "time": "9:30 AM - 6:30 PM"
  // }
]
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const page = async () => {

  const response = await fetch(`${BASE_URL}/api/events`);
  const { events } = await response.json();
  return (
    <section>
      <h1 className="text-center">The Hub For Every Dev <br /> Event You Can't Miss</h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place</p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events && events.length > 0 && events.map((event) => (
            <li key={event.title} className="list-none">
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default page