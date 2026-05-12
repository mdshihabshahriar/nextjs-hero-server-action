'use client';
import { newTaskAction } from "@/lib/actions";
import { ListBox, Select, Button, Input, Label, Modal, TextField, Form, FieldError} from "@heroui/react";

const NewTask = () => {
  return (
    <div className="w-1/2 mx-auto py-8">
      <h2 className="text-5xl">Add New Task</h2>
      <div>
        <Form action={newTaskAction} className="flex flex-col gap-4">
          <TextField isRequired  className="w-full" name="title" type="text" validate={(value) => {
          if (value.length < 5) {
            return "Title must be at least 5 characters";
          }}}>
            <Label>Task</Label>
            <Input placeholder="Enter your Task Title" />
            <FieldError></FieldError>
          </TextField>
          <TextField className="w-full" name="description" type="text">
            <Label>Description</Label>
            <Input placeholder="Enter your Task Description" />
          </TextField>
          <Select
            name="priority"
            className="w-[256px]"
            placeholder="Select one"
          >
            <Label>Priority</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="low" textValue="Low">
                  Low
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="medium" textValue="Medium">
                  Medium
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="high" textValue="High">
                  High
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          <Select name="status" className="w-[256px]" placeholder="Select one">
            <Label>Status</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="pending" textValue="Pending">
                  Pending
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="progress" textValue="Progress">
                  Progress
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="completed" textValue="Completed">
                  Completed
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
          </Select>

          <TextField className="w-full" name="assignee" type="text">
            <Label>Assign To</Label>
            <Input placeholder="Task Assigned To" />
          </TextField>
          <Modal.Footer>
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button slot="close" type="submit">
              Submit Task
            </Button>
          </Modal.Footer>
        </Form>
      </div>
    </div>
  );
};

export default NewTask;
