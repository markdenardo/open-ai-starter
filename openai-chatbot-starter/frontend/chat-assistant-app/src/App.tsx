import React, { useState } from 'react';
import { TextField, Button, Typography, Box, Container } from '@mui/material';

const App: React.FC = () => {
  const [message, setMessage] = useState<string>(''); // message state type is string
  const [response, setResponse] = useState<string>(''); // response state type is string

  const sendMessage = async (): Promise<void> => {
    if (!message) return;

    const responseChunks: string[] = []; // Declare responseChunks as an array of strings
    setResponse(''); // Clear the previous response

    try {
      // Use fetch to handle the streaming response
      const response = await fetch('http://localhost:5000/api/chat-stream', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      if (!response.body) {
        throw new Error('No response body');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        // Read from the stream
        const { value, done: doneReading } = await reader.read();
        done = doneReading;

        // Decode the chunk and accumulate the response
        const chunk = decoder.decode(value, { stream: true });
        responseChunks.push(chunk);

        // Update the response state incrementally
        setResponse(responseChunks.join(''));
      }

      console.log('Stream ended');
    } catch (error) {
      console.error('Error:', error);
      setResponse('Error connecting to the server');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Title */}
        <Typography variant="h4" component="h1" gutterBottom>
          Chat Assistant App
        </Typography>

        {/* User Input */}
        <TextField
          label="Type a message"
          variant="outlined"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          fullWidth
          sx={{ mb: 2 }}
        />

        {/* Send Button */}
        <Button
          variant="contained"
          color="primary"
          onClick={sendMessage}
          sx={{ width: '100%', mb: 2 }}
        >
          Send
        </Button>

        {/* Response */}
        {response && (
          <Box sx={{ width: '100%', padding: 2, border: '1px solid #ddd', borderRadius: 2 }}>
            <Typography variant="h6">Response:</Typography>
            <Typography variant="body1">{response}</Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default App;
