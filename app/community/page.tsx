import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Users,
  MessageCircle,
  Heart,
  Share2,
  Search,
  Plus,
  TrendingUp,
  Calendar,
  Award,
  BookOpen,
  Code,
  Lightbulb,
} from "lucide-react"

const communityStats = [
  { label: "Active Members", value: "12.5K", icon: Users },
  { label: "Discussions", value: "3.2K", icon: MessageCircle },
  { label: "Study Groups", value: "156", icon: BookOpen },
  { label: "Events This Month", value: "24", icon: Calendar },
]

const discussions = [
  {
    id: 1,
    title: "Best practices for React state management in 2024",
    author: "Sarah Chen",
    avatar: "/professional-mentor-1.jpg",
    category: "Web Development",
    replies: 23,
    likes: 45,
    timeAgo: "2 hours ago",
    tags: ["React", "State Management", "Redux"],
    excerpt:
      "I've been working with React for 3 years and wanted to share some insights on modern state management approaches...",
    isHot: true,
  },
  {
    id: 2,
    title: "Machine Learning career transition - need advice",
    author: "Mike Rodriguez",
    avatar: "/professional-mentor-2.jpg",
    category: "Career",
    replies: 18,
    likes: 32,
    timeAgo: "4 hours ago",
    tags: ["Career", "ML", "Transition"],
    excerpt: "Currently a software engineer looking to transition into ML. What would be the best learning path?",
    isHot: false,
  },
  {
    id: 3,
    title: "AWS Solutions Architect exam tips and resources",
    author: "Jennifer Liu",
    avatar: "/professional-mentor-3.jpg",
    category: "Cloud Computing",
    replies: 67,
    likes: 128,
    timeAgo: "1 day ago",
    tags: ["AWS", "Certification", "Study Tips"],
    excerpt: "Just passed the AWS SA exam! Here are the resources and strategies that helped me succeed...",
    isHot: true,
  },
  {
    id: 4,
    title: "Python vs JavaScript for beginners - which to choose?",
    author: "Alex Park",
    avatar: "/professional-headshot.png",
    category: "Programming",
    replies: 41,
    likes: 76,
    timeAgo: "2 days ago",
    tags: ["Python", "JavaScript", "Beginners"],
    excerpt: "A comprehensive comparison for those just starting their programming journey...",
    isHot: false,
  },
]

const studyGroups = [
  {
    id: 1,
    name: "React Advanced Patterns",
    members: 24,
    category: "Web Development",
    nextMeeting: "Jan 22, 2024 - 7:00 PM",
    description: "Deep dive into advanced React patterns, hooks, and performance optimization.",
    tags: ["React", "JavaScript", "Performance"],
    isJoined: true,
  },
  {
    id: 2,
    name: "AWS Certification Study Group",
    members: 18,
    category: "Cloud Computing",
    nextMeeting: "Jan 25, 2024 - 6:00 PM",
    description: "Preparing for AWS Solutions Architect certification together.",
    tags: ["AWS", "Cloud", "Certification"],
    isJoined: false,
  },
  {
    id: 3,
    name: "Machine Learning Fundamentals",
    members: 32,
    category: "AI/ML",
    nextMeeting: "Jan 24, 2024 - 8:00 PM",
    description: "Weekly discussions on ML algorithms, projects, and career advice.",
    tags: ["ML", "Python", "Data Science"],
    isJoined: true,
  },
  {
    id: 4,
    name: "DevOps Best Practices",
    members: 15,
    category: "DevOps",
    nextMeeting: "Jan 26, 2024 - 7:30 PM",
    description: "Sharing experiences with CI/CD, containerization, and infrastructure.",
    tags: ["DevOps", "Docker", "Kubernetes"],
    isJoined: false,
  },
]

const mentors = [
  {
    name: "Dr. Sarah Johnson",
    title: "Senior ML Engineer at Google",
    expertise: ["Machine Learning", "Python", "Data Science"],
    rating: 4.9,
    sessions: 156,
    avatar: "/professional-mentor-1.jpg",
    isAvailable: true,
  },
  {
    name: "Michael Chen",
    title: "Full-Stack Architect at Meta",
    expertise: ["React", "Node.js", "System Design"],
    rating: 4.8,
    sessions: 203,
    avatar: "/professional-mentor-2.jpg",
    isAvailable: true,
  },
  {
    name: "Jennifer Liu",
    title: "Cloud Solutions Architect",
    expertise: ["AWS", "Azure", "DevOps"],
    rating: 4.9,
    sessions: 89,
    avatar: "/professional-mentor-3.jpg",
    isAvailable: false,
  },
]

const upcomingEvents = [
  {
    title: "Tech Career Fair 2024",
    date: "Jan 28, 2024",
    time: "10:00 AM - 4:00 PM",
    type: "Career Event",
    attendees: 245,
  },
  {
    title: "AI/ML Workshop Series",
    date: "Jan 30, 2024",
    time: "2:00 PM - 5:00 PM",
    type: "Workshop",
    attendees: 89,
  },
  {
    title: "Open Source Contribution Day",
    date: "Feb 2, 2024",
    time: "9:00 AM - 6:00 PM",
    type: "Hackathon",
    attendees: 156,
  },
]

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Community</h1>
          <p className="text-gray-600 mt-1">Connect, learn, and grow with fellow learners</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-full px-6 py-2 shadow-lg">
          <Plus className="w-4 h-4 mr-2" />
          New Discussion
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {communityStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Tabs defaultValue="discussions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm rounded-2xl p-1">
          <TabsTrigger value="discussions" className="rounded-xl">
            Discussions
          </TabsTrigger>
          <TabsTrigger value="study-groups" className="rounded-xl">
            Study Groups
          </TabsTrigger>
          <TabsTrigger value="mentors" className="rounded-xl">
            Mentors
          </TabsTrigger>
          <TabsTrigger value="events" className="rounded-xl">
            Events
          </TabsTrigger>
          <TabsTrigger value="resources" className="rounded-xl">
            Resources
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discussions" className="space-y-6">
          {/* Search and Filter */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input placeholder="Search discussions..." className="pl-10 bg-white/50 border-gray-200 rounded-xl" />
                </div>
                <Button variant="outline" className="rounded-xl bg-transparent">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending
                </Button>
                <Button variant="outline" className="rounded-xl bg-transparent">
                  Latest
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Discussions List */}
          <div className="space-y-4">
            {discussions.map((discussion) => (
              <Card
                key={discussion.id}
                className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={discussion.avatar || "/placeholder.svg"} alt={discussion.author} />
                      <AvatarFallback>
                        {discussion.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                            {discussion.title}
                          </h3>
                          {discussion.isHot && (
                            <Badge className="bg-red-500 hover:bg-red-600 text-white border-0 text-xs">HOT</Badge>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">{discussion.timeAgo}</span>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-gray-900">{discussion.author}</span>
                        <Badge variant="outline" className="text-xs">
                          {discussion.category}
                        </Badge>
                      </div>

                      <p className="text-gray-600 text-sm mb-3">{discussion.excerpt}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {discussion.tags.map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            {discussion.replies}
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            {discussion.likes}
                          </div>
                          <Button variant="ghost" size="sm" className="p-1">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="study-groups" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {studyGroups.map((group) => (
              <Card key={group.id} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{group.name}</h3>
                        <Badge variant="outline" className="mb-2">
                          {group.category}
                        </Badge>
                        <p className="text-gray-600 text-sm">{group.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {group.members} members
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Next: {group.nextMeeting}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      {group.isJoined ? (
                        <Button variant="outline" className="flex-1 rounded-xl bg-transparent">
                          Joined
                        </Button>
                      ) : (
                        <Button className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                          Join Group
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                        Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mentors" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors.map((mentor, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <Avatar className="w-20 h-20 mx-auto">
                      <AvatarImage src={mentor.avatar || "/placeholder.svg"} alt={mentor.name} />
                      <AvatarFallback>
                        {mentor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{mentor.name}</h3>
                      <p className="text-sm text-gray-600">{mentor.title}</p>
                    </div>

                    <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Award className="w-4 h-4" />
                        {mentor.rating}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {mentor.sessions} sessions
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-center">
                      {mentor.expertise.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className={`flex-1 rounded-xl ${
                          mentor.isAvailable
                            ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                        disabled={!mentor.isAvailable}
                      >
                        {mentor.isAvailable ? "Book Session" : "Unavailable"}
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                        Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Upcoming Events</h3>
              {upcomingEvents.map((event, index) => (
                <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">{event.title}</h4>
                        <Badge variant="outline" className="mb-2">
                          {event.type}
                        </Badge>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>{event.date}</p>
                          <p>{event.time}</p>
                          <p>{event.attendees} attendees</p>
                        </div>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                      Register
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardHeader>
                <CardTitle>Create Your Own Event</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Event title" className="rounded-xl" />
                <Textarea placeholder="Event description" className="rounded-xl" />
                <Input type="date" className="rounded-xl" />
                <Input type="time" className="rounded-xl" />
                <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                  Create Event
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl w-fit mx-auto">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Code Snippets</h3>
                  <p className="text-sm text-gray-600">Community-shared code examples and solutions</p>
                  <Button variant="outline" className="w-full rounded-xl bg-transparent">
                    Browse Snippets
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl w-fit mx-auto">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Learning Resources</h3>
                  <p className="text-sm text-gray-600">Curated articles, tutorials, and guides</p>
                  <Button variant="outline" className="w-full rounded-xl bg-transparent">
                    Explore Resources
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl w-fit mx-auto">
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Project Ideas</h3>
                  <p className="text-sm text-gray-600">Get inspired with community project suggestions</p>
                  <Button variant="outline" className="w-full rounded-xl bg-transparent">
                    Get Ideas
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
