import { Card } from '@heroui/react';

const TaskCard = ({ task }) => {
  const { title, description } = task;
  return (
    <Card.Root variant="primary" className="border-2 border-primary">
      <Card.Header>
        <Card.Title>{title}</Card.Title>
        <Card.Description>{description}</Card.Description>
      </Card.Header>
      <Card.Content>
        {/* additional content if needed */}
      </Card.Content>
      <Card.Footer>
        <a href="https://heroui.com" target="_blank" rel="noopener noreferrer">
          Creator Hub
        </a>
      </Card.Footer>
    </Card.Root>
  );
};

export default TaskCard;