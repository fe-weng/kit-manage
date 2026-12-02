import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './presentation/layouts/AppLayout'
import GlobalToast from './presentation/components/GlobalToast'
import { ROUTES } from './shared/constants'

const HomePage = lazy(() => import('./presentation/pages/Home'))
const TaskCheckinPage = lazy(() => import('./presentation/pages/TaskCheckin'))
const TaskManagePage = lazy(() => import('./presentation/pages/TaskManage'))
const PetPage = lazy(() => import('./presentation/pages/Pet'))
const PetCollectionPage = lazy(() => import('./presentation/pages/PetCollection'))
const ShopPage = lazy(() => import('./presentation/pages/Shop'))
const MyCouponsPage = lazy(() => import('./presentation/pages/MyCoupons'))
const RedeemHistoryPage = lazy(() => import('./presentation/pages/RedeemHistory'))
const TaskHistoryPage = lazy(() => import('./presentation/pages/TaskHistory'))
const SettingsPage = lazy(() => import('./presentation/pages/Settings'))
const LearnPage = lazy(() => import('./presentation/pages/Learn'))
const LiteracyHomePage = lazy(() => import('./presentation/pages/Learn/LiteracyHomePage'))
const LiteracyReviewPage = lazy(() => import('./presentation/pages/Learn/LiteracyReviewPage'))
const LiteracyPage = lazy(() => import('./presentation/pages/Learn/LiteracyPage'))
const ColoringAlbumPage = lazy(() => import('./presentation/pages/Coloring/AlbumPage'))
const ColoringPaintPage = lazy(() => import('./presentation/pages/Coloring/PaintPage'))
const ColoringDraftListPage = lazy(() => import('./presentation/pages/Coloring/DraftListPage'))
const ColoringFinishedListPage = lazy(() => import('./presentation/pages/Coloring/FinishedListPage'))
const ColoringFinishedViewPage = lazy(() => import('./presentation/pages/Coloring/FinishedViewPage'))

const prefetchPages = [
  () => import('./presentation/pages/Home'),
  () => import('./presentation/pages/TaskCheckin'),
  () => import('./presentation/pages/TaskManage'),
  () => import('./presentation/pages/Pet'),
  () => import('./presentation/pages/PetCollection'),
  () => import('./presentation/pages/Shop'),
  () => import('./presentation/pages/MyCoupons'),
  () => import('./presentation/pages/RedeemHistory'),
  () => import('./presentation/pages/TaskHistory'),
  () => import('./presentation/pages/Settings'),
  () => import('./presentation/pages/Learn'),
  () => import('./presentation/pages/Learn/LiteracyHomePage'),
  () => import('./presentation/pages/Learn/LiteracyReviewPage'),
  () => import('./presentation/pages/Learn/LiteracyPage'),
  () => import('./presentation/pages/Coloring/AlbumPage'),
  () => import('./presentation/pages/Coloring/PaintPage'),
  () => import('./presentation/pages/Coloring/DraftListPage'),
  () => import('./presentation/pages/Coloring/FinishedListPage'),
  () => import('./presentation/pages/Coloring/FinishedViewPage'),
]

function App() {
  useEffect(() => {
    const prefetch = () => prefetchPages.forEach((load) => load())
    if ('requestIdleCallback' in window) {
      requestIdleCallback(prefetch)
    } else {
      setTimeout(prefetch, 2000)
    }
  }, [])

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <GlobalToast />
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen bg-bg">
          <span className="inline-block w-8 h-8 border-3 border-accent/30 border-t-accent rounded-full animate-spin" />
        </div>
      }>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to={ROUTES.HOME} replace />} />
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.TASKS} element={<TaskCheckinPage />} />
            <Route path={ROUTES.TASKS_MANAGE} element={<TaskManagePage />} />
            <Route path={ROUTES.TASK_HISTORY} element={<TaskHistoryPage />} />
            <Route path={ROUTES.PET} element={<PetPage />} />
            <Route path={ROUTES.PET_COLLECTION} element={<PetCollectionPage />} />
            <Route path={ROUTES.SHOP} element={<ShopPage />} />
            <Route path={ROUTES.MY_COUPONS} element={<MyCouponsPage />} />
            <Route path={ROUTES.REDEEM_HISTORY} element={<RedeemHistoryPage />} />
            <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
            <Route path={ROUTES.LEARN} element={<LearnPage />} />
            <Route path={ROUTES.LITERACY} element={<LiteracyHomePage />} />
            <Route path={ROUTES.LITERACY_REVIEW} element={<LiteracyReviewPage />} />
            <Route path={ROUTES.LITERACY_LESSON} element={<LiteracyPage />} />
            <Route path={ROUTES.COLORING} element={<ColoringAlbumPage />} />
            <Route path={ROUTES.COLORING_PAINT} element={<ColoringPaintPage />} />
            <Route path={ROUTES.COLORING_DRAFTS} element={<ColoringDraftListPage />} />
            <Route path={ROUTES.COLORING_DRAFT} element={<ColoringPaintPage />} />
            <Route path={ROUTES.COLORING_FINISHED} element={<ColoringFinishedListPage />} />
            <Route path={ROUTES.COLORING_FINISHED_VIEW} element={<ColoringFinishedViewPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
