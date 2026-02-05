"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Download, FileText, Maximize, BookOpen } from "lucide-react"

interface PDFViewerProps {
  pdfUrl: string
  title: string
  totalPages?: number
}

export function PDFViewer({ pdfUrl, title, totalPages = 10 }: PDFViewerProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(100)

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const handleZoomIn = () => {
    if (zoom < 200) setZoom(zoom + 25)
  }

  const handleZoomOut = () => {
    if (zoom > 50) setZoom(zoom - 25)
  }

  return (
    <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="border-b border-border/30 bg-card/80">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-primary" />
            {title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 border-border/50 hover:bg-primary/20 bg-transparent">
              <Download className="h-4 w-4" />
              Download
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* PDF Content Area */}
        <div className="relative bg-muted/30 overflow-auto" style={{ height: "600px" }}>
          {/* Simulated PDF Content */}
          <div
            className="mx-auto my-8 bg-background rounded-lg shadow-xl border border-border/30 p-8 transition-transform duration-300"
            style={{
              width: `${(595 * zoom) / 100}px`,
              minHeight: `${(842 * zoom) / 100}px`,
              transform: `scale(1)`,
            }}
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center border-b border-border/30 pb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-4">
                  <BookOpen className="h-4 w-4" />
                  Chapter {currentPage}
                </div>
                <h2 className="text-2xl font-bold">{title}</h2>
                <p className="text-muted-foreground mt-2">
                  Page {currentPage} of {totalPages}
                </p>
              </div>

              {/* Simulated Content */}
              <div className="space-y-4 text-sm leading-relaxed">
                <h3 className="text-lg font-semibold text-primary">Section {currentPage}.1: Introduction</h3>
                <p className="text-muted-foreground">
                  This chapter covers the fundamental concepts that form the foundation of the topic. Understanding
                  these principles is crucial for mastering the subject matter presented in the following sections.
                </p>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-primary mb-2">Key Concept</h4>
                  <p className="text-sm text-muted-foreground">
                    Important information highlighted for better retention and understanding. This is a core concept you
                    should remember.
                  </p>
                </div>

                <h3 className="text-lg font-semibold text-primary mt-6">Section {currentPage}.2: Core Principles</h3>
                <p className="text-muted-foreground">
                  The core principles discussed in this section provide the building blocks for more advanced topics.
                  Each principle is explained with examples and practical applications to help reinforce learning.
                </p>

                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Understanding the basic architecture and components</li>
                  <li>Learning the syntax and best practices</li>
                  <li>Applying concepts through hands-on exercises</li>
                  <li>Building real-world projects step by step</li>
                </ul>

                <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 my-4">
                  <h4 className="font-semibold text-accent mb-2">Pro Tip</h4>
                  <p className="text-sm text-muted-foreground">
                    Practice makes perfect! Try to code along with the examples and experiment with different variations
                    to deepen your understanding.
                  </p>
                </div>

                <h3 className="text-lg font-semibold text-primary mt-6">Section {currentPage}.3: Practical Examples</h3>
                <p className="text-muted-foreground">
                  This section provides practical examples that demonstrate how to apply the concepts learned in
                  real-world scenarios. Each example is carefully crafted to illustrate specific use cases and common
                  patterns.
                </p>

                {/* Code Example */}
                <div className="bg-background border border-border rounded-lg p-4 font-mono text-xs overflow-x-auto">
                  <div className="text-muted-foreground mb-2">// Example Code</div>
                  <div>
                    <span className="text-primary">const</span> example = {"{"}
                  </div>
                  <div className="pl-4">
                    name: <span className="text-chart-3">"Learning Module"</span>,
                  </div>
                  <div className="pl-4">
                    chapter: <span className="text-accent">{currentPage}</span>,
                  </div>
                  <div className="pl-4">
                    difficulty: <span className="text-chart-3">"intermediate"</span>
                  </div>
                  <div>{"}"};</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex items-center justify-between p-4 border-t border-border/30 bg-card/80">
          {/* Page Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="h-9 w-9 border-border/50 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-muted/50">
              <span className="text-sm font-medium">
                {currentPage} / {totalPages}
              </span>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="h-9 w-9 border-border/50 bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Progress */}
          <div className="hidden sm:flex items-center gap-3">
            <div className="w-32 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full xp-bar rounded-full transition-all duration-300"
                style={{ width: `${(currentPage / totalPages) * 100}%` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{Math.round((currentPage / totalPages) * 100)}%</span>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomOut}
              disabled={zoom <= 50}
              className="h-9 w-9 border-border/50 bg-transparent"
            >
              <ZoomOut className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium w-12 text-center">{zoom}%</span>
            <Button
              variant="outline"
              size="icon"
              onClick={handleZoomIn}
              disabled={zoom >= 200}
              className="h-9 w-9 border-border/50"
            >
              <ZoomIn className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9 border-border/50 bg-transparent">
              <Maximize className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
