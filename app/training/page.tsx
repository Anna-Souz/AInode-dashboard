import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  GraduationCap,
  Clock,
  Users,
  Star,
  Search,
  Play,
  CheckCircle,
  BookOpen,
  Award,
  Target,
  Calendar,
  TrendingUp,
} from "lucide-react"

const trainingPrograms = [
  {
    id: 1,
    title: "Full-Stack Developer Bootcamp",
    provider: "TechAcademy Pro",
    category: "Web Development",
    level: "Intermediate",
    duration: "16 weeks",
    format: "Live Online",
    price: "$2,999",
    rating: 4.9,
    students: 1250,
    status: "Enrolled",
    progress: 65,
    nextSession: "2024-01-20 10:00 AM",
    description: "Comprehensive program covering React, Node.js, databases, and deployment.",
    skills: ["React", "Node.js", "MongoDB", "AWS", "Git"],
    instructor: "Sarah Johnson",
    startDate: "2024-01-15",
    completionRate: 89,
  },
  {
    id: 2,
    title: "AI/ML Engineering Certification",
    provider: "DataScience Institute",
    category: "Artificial Intelligence",
    level: "Advanced",
    duration: "24 weeks",
    format: "Self-Paced",
    price: "$4,499",
    rating: 4.8,
    students: 890,
    status: "Available",
    progress: 0,
    description: "Master machine learning algorithms, deep learning, and AI deployment.",
    skills: ["Python", "TensorFlow", "PyTorch", "MLOps", "Statistics"],
    instructor: "Dr. Michael Chen",
    startDate: "2024-02-01",
    completionRate: 92,
  },
  {
    id: 3,
    title: "Cloud Architecture Mastery",
    provider: "CloudExperts",
    category: "Cloud Computing",
    level: "Advanced",
    duration: "12 weeks",
    format: "Hybrid",
    price: "$3,299",
    rating: 4.7,
    students: 650,
    status: "Completed",
    progress: 100,
    completedDate: "2023-12-15",
    description: "Design and implement scalable cloud solutions on AWS, Azure, and GCP.",
    skills: ["AWS", "Azure", "Kubernetes", "Terraform", "DevOps"],
    instructor: "Jennifer Liu",
    completionRate: 85,
    certificate: "AWS Solutions Architect Professional",
  },
  {
    id: 4,
    title: "Cybersecurity Fundamentals",
    provider: "SecureLearn",
    category: "Security",
    level: "Beginner",
    duration: "8 weeks",
    format: "Live Online",
    price: "$1,899",
    rating: 4.6,
    students: 420,
    status: "Waitlist",
    progress: 0,
    nextIntake: "2024-02-15",
    description: "Learn ethical hacking, network security, and incident response.",
    skills: ["Network Security", "Penetration Testing", "SIEM", "Compliance"],
    instructor: "Alex Rodriguez",
    completionRate: 78,
  },
]

const upcomingEvents = [
  {
    title: "React Advanced Patterns Workshop",
    date: "2024-01-22",
    time: "2:00 PM - 5:00 PM",
    type: "Workshop",
    instructor: "Sarah Johnson",
  },
  {
    title: "Machine Learning Career Panel",
    date: "2024-01-25",
    time: "6:00 PM - 7:30 PM",
    type: "Webinar",
    instructor: "Industry Experts",
  },
  {
    title: "AWS Certification Study Group",
    date: "2024-01-28",
    time: "10:00 AM - 12:00 PM",
    type: "Study Group",
    instructor: "Jennifer Liu",
  },
]

const achievements = [
  {
    title: "Full-Stack Developer",
    issuer: "TechAcademy Pro",
    date: "2023-12-15",
    skills: ["React", "Node.js", "MongoDB"],
    verified: true,
  },
  {
    title: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023-11-20",
    skills: ["AWS", "Cloud Architecture"],
    verified: true,
  },
  {
    title: "Python Programming",
    issuer: "CodeMaster Institute",
    date: "2023-10-10",
    skills: ["Python", "Data Structures"],
    verified: true,
  },
]

const stats = [
  { label: "Programs Enrolled", value: "4", icon: GraduationCap },
  { label: "Completed", value: "1", icon: CheckCircle },
  { label: "Certificates Earned", value: "3", icon: Award },
  { label: "Study Hours", value: "240", icon: Clock },
]

export default function TrainingPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Enrolled":
        return "bg-blue-500 hover:bg-blue-600"
      case "Completed":
        return "bg-green-500 hover:bg-green-600"
      case "Available":
        return "bg-cyan-500 hover:bg-cyan-600"
      case "Waitlist":
        return "bg-yellow-500 hover:bg-yellow-600"
      default:
        return "bg-gray-500 hover:bg-gray-600"
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "text-green-600 bg-green-50"
      case "Intermediate":
        return "text-yellow-600 bg-yellow-50"
      case "Advanced":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Training Programs</h1>
          <p className="text-gray-600 mt-1">Advance your career with professional training and certifications</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-full px-6 py-2 shadow-lg">
          Browse Programs
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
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

      <Tabs defaultValue="programs" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm rounded-2xl p-1">
          <TabsTrigger value="programs" className="rounded-xl">
            Training Programs
          </TabsTrigger>
          <TabsTrigger value="events" className="rounded-xl">
            Events & Workshops
          </TabsTrigger>
          <TabsTrigger value="achievements" className="rounded-xl">
            Achievements
          </TabsTrigger>
          <TabsTrigger value="progress" className="rounded-xl">
            Progress Tracking
          </TabsTrigger>
        </TabsList>

        <TabsContent value="programs" className="space-y-6">
          {/* Search and Filter */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search training programs..."
                    className="pl-10 bg-white/50 border-gray-200 rounded-xl"
                  />
                </div>
                <Select>
                  <SelectTrigger className="w-full md:w-48 bg-white/50 border-gray-200 rounded-xl">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="web-dev">Web Development</SelectItem>
                    <SelectItem value="ai-ml">AI/ML</SelectItem>
                    <SelectItem value="cloud">Cloud Computing</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                  </SelectContent>
                </Select>
                <Select>
                  <SelectTrigger className="w-full md:w-48 bg-white/50 border-gray-200 rounded-xl">
                    <SelectValue placeholder="Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Training Programs Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {trainingPrograms.map((program) => (
              <Card
                key={program.id}
                className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{program.title}</h3>
                          <Badge className={`${getStatusColor(program.status)} text-white border-0`}>
                            {program.status}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-sm mb-2">by {program.provider}</p>
                        <p className="text-gray-600 text-sm mb-3">{program.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <Badge className={`${getLevelColor(program.level)} border-0`}>{program.level}</Badge>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {program.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {program.students}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {program.rating}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {program.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {program.status === "Enrolled" && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{program.progress}% complete</span>
                        </div>
                        <Progress value={program.progress} className="h-2" />
                        <p className="text-sm text-blue-600">Next session: {program.nextSession}</p>
                      </div>
                    )}

                    {program.status === "Completed" && (
                      <div className="p-3 bg-green-50 rounded-xl">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm font-medium text-green-800">
                            Completed on {program.completedDate}
                          </span>
                        </div>
                        {program.certificate && (
                          <p className="text-sm text-green-600 mt-1">Certificate: {program.certificate}</p>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-lg font-bold text-gray-900">{program.price}</div>
                      <div className="flex gap-2">
                        {program.status === "Available" && (
                          <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                            Enroll Now
                          </Button>
                        )}
                        {program.status === "Enrolled" && (
                          <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl">
                            <Play className="w-4 h-4 mr-2" />
                            Continue
                          </Button>
                        )}
                        {program.status === "Completed" && (
                          <Button variant="outline" className="rounded-xl bg-transparent">
                            <Award className="w-4 h-4 mr-2" />
                            View Certificate
                          </Button>
                        )}
                        {program.status === "Waitlist" && (
                          <Button variant="outline" className="rounded-xl bg-transparent">
                            Join Waitlist
                          </Button>
                        )}
                        <Button variant="outline" size="sm" className="rounded-xl bg-transparent">
                          Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{event.title}</h4>
                      <Badge variant="outline" className="text-xs">
                        {event.type}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>{event.date}</p>
                      <p>{event.time}</p>
                      <p>Instructor: {event.instructor}</p>
                    </div>
                    <Button
                      size="sm"
                      className="mt-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg"
                    >
                      Register
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  Learning Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Study Materials</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Access course materials, practice exercises, and reference guides.
                  </p>
                  <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                    Browse Library
                  </Button>
                </div>
                <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Practice Labs</h4>
                  <p className="text-sm text-gray-600 mb-3">Hands-on coding environments and project templates.</p>
                  <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                    Launch Lab
                  </Button>
                </div>
                <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-2">Career Guidance</h4>
                  <p className="text-sm text-gray-600 mb-3">Resume tips, interview prep, and job search strategies.</p>
                  <Button size="sm" variant="outline" className="rounded-lg bg-transparent">
                    Get Guidance
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">Issued by {achievement.issuer}</p>
                      <p className="text-sm text-gray-500 mb-3">{achievement.date}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {achievement.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      {achievement.verified && (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-green-600">Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Learning Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Full-Stack Development</span>
                      <span className="font-medium">65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Cloud Architecture</span>
                      <span className="font-medium">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>AI/ML Engineering</span>
                      <span className="font-medium">0%</span>
                    </div>
                    <Progress value={0} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-green-600" />
                  Goals & Milestones
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="font-medium text-green-800">Complete Cloud Certification</span>
                  </div>
                  <p className="text-sm text-green-600">Achieved on Dec 15, 2023</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="font-medium text-blue-800">Finish Full-Stack Bootcamp</span>
                  </div>
                  <p className="text-sm text-blue-600">Target: March 15, 2024</p>
                </div>
                <div className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium text-yellow-800">Start AI/ML Program</span>
                  </div>
                  <p className="text-sm text-yellow-600">Target: February 1, 2024</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
