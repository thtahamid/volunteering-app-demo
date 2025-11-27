// Navigation History
const navigationHistory = []
let currentRole = "volunteer"

// Mock Event Data
const mockEvents = [
  {
    id: 0,
    title: "Beach Cleanup Drive",
    category: "Environment",
    date: "Sat, Dec 14",
    time: "9:00 AM",
    duration: "3 hours",
    location: "Sunset Beach",
    spotsLeft: 5,
    totalSpots: 30,
    description:
      "Join us for our monthly beach cleanup initiative! Help keep our coastline clean and protect marine life.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 1,
    title: "Community Food Bank",
    category: "Community",
    date: "Sun, Dec 15",
    time: "10:00 AM",
    duration: "4 hours",
    location: "Downtown Center",
    spotsLeft: 12,
    totalSpots: 25,
    description: "Help sort and distribute food to families in need. Make a difference in your community.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 2,
    title: "Senior Center Visit",
    category: "Community",
    date: "Mon, Dec 16",
    time: "2:00 PM",
    duration: "2 hours",
    location: "Oakwood Senior Center",
    spotsLeft: 8,
    totalSpots: 15,
    description: "Spend time with seniors, play games, read books, and bring joy to their day.",
    image: "/placeholder.svg?height=300&width=400",
  },
]

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Nemo app initialized")
  // Start with onboarding
  navigateTo("onboarding")
})

// Navigation Function
function navigateTo(screenId, eventId = null) {
  console.log(`[v0] Navigating to: ${screenId}`)

  // Hide all screens
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.remove("active")
  })

  // Show target screen
  const targetScreen = document.getElementById(screenId)
  if (targetScreen) {
    targetScreen.classList.add("active")
    navigationHistory.push(screenId)

    // Update event detail if needed
    if (screenId === "event-detail" && eventId !== null) {
      updateEventDetail(eventId)
    }

    // Scroll to top
    window.scrollTo(0, 0)
  }
}

function goBack() {
  if (navigationHistory.length > 1) {
    navigationHistory.pop() // Remove current
    const previousScreen = navigationHistory[navigationHistory.length - 1]
    navigationHistory.pop() // Remove it again so navigateTo can add it
    navigateTo(previousScreen)
  }
}

// Role Selection
function selectRole(role) {
  console.log(`[v0] Role selected: ${role}`)
  currentRole = role
  navigateTo("signin")
}

// Sign In
function handleSignIn(event) {
  event.preventDefault()
  console.log("[v0] Sign in submitted")
  if (currentRole === "volunteer") {
    navigateTo("home-volunteer")
  } else {
    navigateTo("home-organiser")
  }
}

function handleGoogleSignIn() {
  console.log("[v0] Google sign in clicked")
  if (currentRole === "volunteer") {
    navigateTo("home-volunteer")
  } else {
    navigateTo("home-organiser")
  }
}

// Update Event Detail
function updateEventDetail(eventId) {
  const event = mockEvents[eventId]
  if (!event) return

  console.log(`[v0] Updating event detail for: ${event.title}`)

  const detailScreen = document.getElementById("event-detail")
  const heroImage = detailScreen.querySelector(".hero-image")
  const title = detailScreen.querySelector(".event-detail-header h1")
  const categoryBadge = detailScreen.querySelector(".category-badge")
  const dateValue = detailScreen.querySelectorAll(".detail-value")[0]
  const locationValue = detailScreen.querySelectorAll(".detail-value")[1]
  const volunteersValue = detailScreen.querySelectorAll(".detail-value")[2]
  const description = detailScreen.querySelector(".event-description")

  if (heroImage) heroImage.src = event.image
  if (title) title.textContent = event.title
  if (categoryBadge) categoryBadge.textContent = event.category
  if (dateValue)
    dateValue.textContent = `${event.date} • ${event.time} - ${event.time.split(":")[0]}:00 ${event.time.includes("AM") ? "PM" : "AM"}`
  if (locationValue) locationValue.textContent = event.location
  if (volunteersValue)
    volunteersValue.textContent = `${event.totalSpots - event.spotsLeft}/${event.totalSpots} registered`
  if (description) description.textContent = event.description
}

// Registration
function handleRegistration(event) {
  event.preventDefault()
  console.log("[v0] Registration submitted")
  alert("Registration successful! You will receive a confirmation email.")
  navigateTo("home-volunteer")
}

// QR Scan
function simulateQRScan() {
  console.log("[v0] Simulating QR scan")
  setTimeout(() => {
    navigateTo("qr-success")
  }, 1000)
}

// Map Pin Click
function showEventPin(eventId) {
  console.log(`[v0] Map pin clicked: ${eventId}`)
  const mapCard = document.getElementById("map-event-card")
  if (mapCard) {
    mapCard.style.display = "block"
  }
}

// Tabs
function switchTab(tabName) {
  console.log(`[v0] Switching tab: ${tabName}`)

  // Update tab buttons
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.remove("active")
  })
  event.target.classList.add("active")

  // Show/hide content
  const upcomingEvents = document.getElementById("upcoming-events")
  const pastEvents = document.getElementById("past-events")

  if (tabName === "upcoming") {
    if (upcomingEvents) upcomingEvents.style.display = "flex"
    if (pastEvents) pastEvents.style.display = "none"
  } else {
    if (upcomingEvents) upcomingEvents.style.display = "none"
    if (pastEvents) pastEvents.style.display = "flex"
  }
}

// Ticket Modal
function showTicket() {
  console.log("[v0] Showing ticket modal")
  const modal = document.getElementById("ticket-modal")
  if (modal) {
    modal.classList.add("active")
  }
}

function closeModal() {
  console.log("[v0] Closing modal")
  const modal = document.getElementById("ticket-modal")
  if (modal) {
    modal.classList.remove("active")
  }
}

// Close modal on outside click
document.getElementById("ticket-modal")?.addEventListener("click", (e) => {
  if (e.target.id === "ticket-modal") {
    closeModal()
  }
})

// Create Event
function handleCreateEvent(event) {
  event.preventDefault()
  console.log("[v0] Create event submitted")
  alert("Event created successfully!")
  navigateTo("organiser-tools")
}

// Simple chart placeholder (would use Chart.js in production)
const contributionChart = document.getElementById("contributionChart")
if (contributionChart) {
  const ctx = contributionChart.getContext("2d")
  ctx.fillStyle = "#94A3B8"
  ctx.font = "14px Inter"
  ctx.textAlign = "center"
  ctx.fillText("Contribution chart will display here", contributionChart.width / 2, contributionChart.height / 2)
}

const eventsChart = document.getElementById("eventsChart")
if (eventsChart) {
  const ctx = eventsChart.getContext("2d")
  ctx.fillStyle = "#94A3B8"
  ctx.font = "14px Inter"
  ctx.textAlign = "center"
  ctx.fillText("Events performance chart will display here", eventsChart.width / 2, eventsChart.height / 2)
}
