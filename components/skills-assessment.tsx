import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Brain, Target, TrendingUp } from "lucide-react"

export function SkillsAssessment() {
  const assessments = [
    { name: "AI/ML Fundamentals", score: 88, status: "completed", difficulty: "Advanced" },
    { name: "System Design", score: 0, status: "pending", difficulty: "Expert" },
    { name: "Data Structures", score: 92, status: "completed", difficulty: "Intermediate" },
  ]

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-gray-900">
          <Brain className="h-5 w-5 text-blue-600" />
          Skills Assessment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {assessments.map((assessment, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">{assessment.name}</span>
              <Badge
                variant={assessment.status === "completed" ? "default" : "secondary"}
                className={
                  assessment.status === "completed" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                }
              >
                {assessment.difficulty}
              </Badge>
            </div>
            {assessment.status === "completed" ? (
              <div className="space-y-1">
                <Progress value={assessment.score} className="h-2" />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Score: {assessment.score}%</span>
                  <span>Completed</span>
                </div>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="w-full bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 text-blue-700 hover:from-blue-100 hover:to-cyan-100"
              >
                <Target className="h-4 w-4 mr-2" />
                Start Assessment
              </Button>
            )}
          </div>
        ))}

        <div className="pt-4 border-t border-gray-100">
          <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white">
            <TrendingUp className="h-4 w-4 mr-2" />
            View All Assessments
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
