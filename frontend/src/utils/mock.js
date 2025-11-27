// Mock data storage for email submissions
let waitlistEmails = [];

// Mock function to simulate email submission
export const mockEmailSubmit = (email) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && email.includes('@')) {
        waitlistEmails.push({
          email,
          timestamp: new Date().toISOString(),
          id: Date.now()
        });
        console.log('✅ Email added to waitlist:', email);
        console.log('📊 Total waitlist subscribers:', waitlistEmails.length);
        resolve({ success: true, message: 'Email added to waitlist' });
      } else {
        reject({ success: false, message: 'Invalid email' });
      }
    }, 500);
  });
};

// Get all waitlist emails (for debugging)
export const getWaitlistEmails = () => {
  return [...waitlistEmails];
};

// Clear waitlist (for testing)
export const clearWaitlist = () => {
  waitlistEmails = [];
  console.log('🧹 Waitlist cleared');
};