import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ProfileOverview } from "@/components/profile-overview"
import { LearningPath } from "@/components/learning-path"
import { SkillsAssessment } from "@/components/skills-assessment"
import { StudySchedule } from "@/components/study-schedule"
import { RecentActivity } from "@/components/recent-activity"
import { VisualMetrics } from "@/components/visual-metrics"

export default function Dashboard() {
  return (
    <div className="min-h-screen ainode-gradient">
      <div className="space-y-6 p-6">
        <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-0 rounded-2xl ainode-card-hover">
          <CardContent className="p-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20 ring-4 ring-blue-100 shadow-lg">
                  <AvatarImage src="/professional-headshot.png" alt="Alex Chen" />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white text-xl font-bold">
                    AC
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 mb-1">Alex Chen</h1>
                  <p className="text-slate-600 text-lg">Software Engineer | AI/ML Enthusiast</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-slate-500">Active learner</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="text-center">
                  <Badge
                    variant="secondary"
                    className="bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 px-6 py-3 rounded-full border border-blue-200 text-lg font-semibold"
                  >
                    Overall Score 92%
                  </Badge>
                </div>
                <div className="text-center bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl">
                  <p className="text-sm text-slate-600 font-medium">Certifications</p>
                  <p className="text-2xl font-bold text-blue-600">15</p>
                </div>
                <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-full px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300 font-semibold">
                  Add Skill to IDP
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="ainode-blue-gradient text-white shadow-xl border-0 rounded-2xl ainode-card-hover">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold mb-3">Welcome back, Alex! 👋</h2>
                <p className="text-blue-100 text-lg">
                  You're making great progress on your learning journey. Keep it up!
                </p>
              </div>
              <div className="text-right bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-sm text-blue-100 font-medium">Today's Goal</p>
                <p className="text-2xl font-bold">Complete 2 Assessments</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <VisualMetrics />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ProfileOverview />
          <LearningPath />
          <SkillsAssessment />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StudySchedule />
          <RecentActivity />
        </div>
      </div>
    </div>
  )
}
