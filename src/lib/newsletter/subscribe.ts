export interface NewsletterSubscription {
  name: string;
  email: string;
}

export interface NewsletterResponse {
  success: boolean;
  message?: string;
}

export async function subscribeToNewsletter(
  data: NewsletterSubscription
): Promise<NewsletterResponse> {
  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || 'Failed to subscribe',
      };
    }

    return {
      success: true,
      message: result.message || 'Successfully subscribed!',
    };
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return {
      success: false,
      message: 'Network error. Please try again.',
    };
  }
}
