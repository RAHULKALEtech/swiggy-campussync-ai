import React, { useState } from 'react';
import { CalendarPlus, CalendarDays, Users, IndianRupee, PackageCheck, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../store/AppContext';
import { KpiCard, SectionHeader } from '../common/UIPrimitives';
import { CampusEvent } from '../../types';

export const OrganizerDashboard: React.FC = () => {
  const { organizerTab, setOrganizerTab, events, createEvent } = useApp();

  const [title, setTitle] = useState('');
  const [type, setType] = useState<CampusEvent['type']>('Workshop');
  const [location, setLocation] = useState('Seminar Hall 2');
  const [date, setDate] = useState('Jan 5, 2027');
  const [timeWindow, setTimeWindow] = useState('10:00 AM – 4:00 PM');
  const [preorderDeadline, setPreorderDeadline] = useState('Jan 4, 8:00 PM');
  const [expectedAttendees, setExpectedAttendees] = useState(150);
  const [pkgName, setPkgName] = useState('Workshop Express Lunch Box');
  const [pkgPrice, setPkgPrice] = useState(119);
  const [description, setDescription] = useState('');

  const totalPreorders = events.reduce((s, e) => s + e.preordersCount, 0);
  const totalRevenue = events.reduce((s, e) => s + e.estimatedRevenue, 0);
  const totalAttendees = events.reduce((s, e) => s + e.expectedAttendees, 0);

  const chartData = events.map((e) => ({
    name: e.title.split(' ').slice(0, 2).join(' '),
    booked: e.preordersCount,
    expected: e.expectedAttendees,
  }));

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createEvent({
      title,
      type,
      location,
      date,
      timeWindow,
      preorderDeadline,
      expectedAttendees,
      organizerName: 'Campus Student Council (Demo)',
      description: description || 'Synchronized bulk preorder drop via CampusSync AI Event Mode.',
      packages: [
        {
          id: `pkg-${Date.now()}`,
          name: pkgName,
          pricePerHead: pkgPrice,
          itemsIncluded: ['Main Wrap / Bowl', 'Beverage', 'Dessert Bite'],
          dietary: 'mixed',
          minUnits: 30,
          bookedUnits: 0,
        },
      ],
    });
    setTitle('');
    setDescription('');
    setOrganizerTab('overview');
  };

  if (organizerTab === 'create') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Create Campus Event Mode"
          subtitle="Configure preorder windows, venues, and bulk meal packages. Published events appear immediately in the Student Portal."
          badge="Interactive Demo"
        />
        <form onSubmit={handleCreate} className="card p-6 space-y-5 max-w-3xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Event Name</label>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Cloud Native Student Summit" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Event Type</label>
              <select value={type} onChange={(e) => setType(e.target.value as any)} className="input-field">
                {['Hackathon', 'College Fest', 'Workshop', 'Sports', 'Cultural Night', 'Tech Talk'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Venue / Drop Point</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Event Date</label>
              <input value={date} onChange={(e) => setDate(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Time Window</label>
              <input value={timeWindow} onChange={(e) => setTimeWindow(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Preorder Cutoff</label>
              <input value={preorderDeadline} onChange={(e) => setPreorderDeadline(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Expected Attendees</label>
              <input type="number" min={20} max={5000} value={expectedAttendees} onChange={(e) => setExpectedAttendees(Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Default Meal Package Name</label>
              <input value={pkgName} onChange={(e) => setPkgName(e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Package Price / Head (₹)</label>
              <input type="number" min={50} max={500} value={pkgPrice} onChange={(e) => setPkgPrice(Number(e.target.value))} className="input-field" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-charcoal-600 mb-1 block">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe delivery wave schedule and pickup bay instructions..."
                className="input-field"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOrganizerTab('overview')} className="btn-secondary text-xs">
              Cancel
            </button>
            <button type="submit" className="btn-primary text-xs px-5">
              <CalendarPlus className="h-4 w-4" /> Publish Event Preorder Menu
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (organizerTab === 'packages') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Bulk Event Food Packages"
          subtitle="Monitor unit bookings, minimum thresholds, and kitchen allocation across all college events."
          badge="Demo Packages"
        />
        <div className="grid md:grid-cols-2 gap-4">
          {events.flatMap((evt) =>
            evt.packages.map((pkg) => {
              const pct = Math.min(100, Math.round((pkg.bookedUnits / Math.max(1, pkg.minUnits * 2)) * 100));
              return (
                <div key={pkg.id} className="card p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-indigo-600">{evt.title}</p>
                      <h3 className="text-base font-extrabold text-charcoal-900 mt-0.5">{pkg.name}</h3>
                    </div>
                    <span className="pill-badge bg-swiggy-50 text-swiggy-700">₹{pkg.pricePerHead}/head</span>
                  </div>
                  <p className="text-xs text-charcoal-600">{pkg.itemsIncluded.join(' • ')}</p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-charcoal-500">Booked Units</span>
                      <span className="text-charcoal-900">{pkg.bookedUnits} (min {pkg.minUnits})</span>
                    </div>
                    <div className="h-2 rounded-full bg-charcoal-100 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            }),
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Campus Event Organizer Console"
        subtitle="Eliminate fest & hackathon food queues with scheduled preorder waves and predictable partner supply."
        badge="Demo Analytics"
        action={
          <button onClick={() => setOrganizerTab('create')} className="btn-primary text-xs">
            <CalendarPlus className="h-4 w-4" /> Create New Event
          </button>
        }
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Active Events" value={String(events.length)} subtext="Across campus venues" icon={<CalendarDays className="h-5 w-5" />} accent="indigo" />
        <KpiCard label="Total Preorders" value={String(totalPreorders)} trend={`${Math.round((totalPreorders / Math.max(1, totalAttendees)) * 100)}% attach`} subtext="Of expected attendees" icon={<PackageCheck className="h-5 w-5" />} accent="emerald" />
        <KpiCard label="Expected Attendees" value={totalAttendees.toLocaleString('en-IN')} subtext="Fests, hackathons & sports" icon={<Users className="h-5 w-5" />} accent="orange" />
        <KpiCard label="Est. Gross Value" value={`₹${totalRevenue.toLocaleString('en-IN')}`} subtext="Demo preorder GMV" icon={<IndianRupee className="h-5 w-5" />} accent="charcoal" />
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900">Expected Attendance vs. Food Preorders</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#686B78' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="expected" fill="#D8DCE5" radius={[6, 6, 0, 0]} name="Expected Attendees" />
                <Bar dataKey="booked" fill="#FC8019" radius={[6, 6, 0, 0]} name="Meal Preorders" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 card p-5 space-y-3">
          <h3 className="text-base font-extrabold text-charcoal-900">Event Schedule &amp; Fulfillment Status</h3>
          <div className="space-y-3">
            {events.map((evt) => (
              <div key={evt.id} className="rounded-xl border border-charcoal-100 bg-charcoal-50/50 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="pill-badge bg-indigo-50 text-indigo-700 text-[10px] py-0.5">{evt.type}</span>
                  <span className={`pill-badge text-[10px] py-0.5 ${evt.status === 'LIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {evt.status}
                  </span>
                </div>
                <p className="text-sm font-extrabold text-charcoal-900">{evt.title}</p>
                <p className="text-xs text-charcoal-500 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {evt.location} • {evt.date}
                </p>
                <div className="flex justify-between text-xs pt-1 border-t border-charcoal-100">
                  <span className="text-charcoal-600">{evt.preordersCount} / {evt.expectedAttendees} booked</span>
                  <span className="font-extrabold text-emerald-700">₹{evt.estimatedRevenue.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
