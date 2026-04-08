import { useNavigate, useOutletContext } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import TopNavbar from '../components/TopNavbar';
import { Icons } from '../components/Icons';

const DonorDashboard = () => {
  const navigate = useNavigate();
  const { userRole } = useOutletContext();

  const recentDonations = [
    { id: 1, item: 'Fresh Vegetables', quantity: '5 kg', date: '2024-01-15', status: 'delivered', recipient: 'Community Kitchen' },
    { id: 2, item: 'Bread & Bakery', quantity: '20 items', date: '2024-01-14', status: 'pending', recipient: 'Food Bank' },
    { id: 3, item: 'Canned Goods', quantity: '15 cans', date: '2024-01-13', status: 'delivered', recipient: 'Shelter Home' },
  ];

  return (
    <>
      <TopNavbar 
        title="Donor Dashboard" 
        subtitle="Track your donations and make an impact"
        userRole={userRole}
      />
      
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <StatCard
            title="Total Donations"
            value="25"
            icon={<Icons.Gift />}
            trend="up"
            trendValue="+12% this month"
            color="primary"
          />
          <StatCard
            title="Pending Requests"
            value="5"
            icon={<Icons.Alert />}
            color="orange"
          />
          <StatCard
            title="People Helped"
            value="48"
            icon={<Icons.Users />}
            trend="up"
            trendValue="+8 this week"
            color="blue"
          />
          <StatCard
            title="Impact Score"
            value="92%"
            icon={<Icons.Check />}
            color="green"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding={false} className="lg:col-span-2">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Recent Donations</h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="p-4 space-y-3">
              {recentDonations.map((donation) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary-300 hover:bg-primary-50/30 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                      <Icons.Gift />
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">{donation.item}</p>
                      <p className="text-sm text-text-secondary">{donation.quantity} • {donation.recipient}</p>
                      <p className="text-xs text-text-secondary mt-0.5">{donation.date}</p>
                    </div>
                  </div>
                  <Badge variant={donation.status === 'delivered' ? 'success' : 'warning'}>
                    {donation.status === 'delivered' ? 'Delivered' : 'Pending'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card padding={false}>
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-text-primary">Quick Actions</h2>
            </div>
            <div className="p-4 space-y-2">
              <Button
                onClick={() => navigate('/donate')}
                className="w-full justify-start gap-3"
                variant="outline"
              >
                <Icons.Gift />
                <span>Donate Food</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.History />
                <span>View History</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Chart />
                <span>View Analytics</span>
              </Button>
              <Button className="w-full justify-start gap-3" variant="outline">
                <Icons.Settings />
                <span>Settings</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default DonorDashboard;
