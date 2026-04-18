export function formatTaskDate(date: string | null) {
  if (!date) {
    return 'Not completed yet';
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
}

export function getTodayLabel() {
  const currentDate = new Date();

  return {
    date: currentDate.toLocaleDateString('en-GB'),
    weekday: currentDate.toLocaleDateString('en-US', {
      weekday: 'long',
    }),
  };
}
