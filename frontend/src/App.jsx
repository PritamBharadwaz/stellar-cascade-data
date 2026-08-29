import { Routes, Route } from 'react-router-dom';
import AdminDashboard from './pages/AdminDashboard';
import FamilyTree from './pages/FamilyTree';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Login from './pages/Login';
import People from './pages/People';
import PersonProfile from './pages/PersonProfile';
import Signup from './pages/Signup';
import Stories from './pages/Stories';
import Timeline from './pages/Timeline';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/family-tree" element={<FamilyTree />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/login" element={<Login />} />
      <Route path="/people" element={<People />} />
      <Route path="/people/:id" element={<PersonProfile />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/stories" element={<Stories />} />
      <Route path="/timeline" element={<Timeline />} />
    </Routes>
  );
}
