import { Button, Popover, Typography, type FormInstance } from "antd";
import { BulbOutlined, ReloadOutlined } from "@ant-design/icons";
import { useImproveDescription, type AIItemData } from "@/entities/ai";
import type { AdUpdatePayload } from "@/entities/ad";
import { useState } from "react";

const { Text } = Typography;

interface AiDescriptionButtonProps {
  form: FormInstance<AdUpdatePayload>;
}

export default function AdAIDescriptionButton({
  form,
}: AiDescriptionButtonProps) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const mutation = useImproveDescription();
  const description = form.getFieldValue("description");

  const onClick = async () => {
    setUsed(true);
    const values = form.getFieldsValue();
    const adData: AIItemData = {
      category: values.category,
      title: values.title,
      price: values.price ?? 0,
      description: values.description,
      params: values.params,
    };

    mutation.mutate(adData, {
      onSuccess: () => {
        setOpen(true);
      },
      onError: () => {
        setOpen(true);
      },
    });
  };

  const onApply = (description: string) => {
    form.setFieldsValue({ description });
    mutation.reset();
    setOpen(false);
  };

  const handleClose = () => {
    mutation.reset();
    setOpen(false);
  };

  const success = mutation.data && (
    <>
      <Text>{mutation.data.description}</Text>
      <div
        style={{
          marginTop: 12,
          display: "flex",
          gap: 8,
          justifyContent: "flex-end",
        }}
      >
        <Button
          size="small"
          type="primary"
          onClick={() => onApply(mutation.data.description)}
        >
          Применить
        </Button>
        <Button size="small" onClick={handleClose}>
          Закрыть
        </Button>
      </div>
    </>
  );

  const failure = mutation.error && (
    <>
      <Text type="secondary" style={{ display: "block", marginTop: 8 }}>
        {mutation.error.message}
      </Text>
      <div style={{ marginTop: 12, textAlign: "right" }}>
        <Button size="small" onClick={handleClose}>
          Закрыть
        </Button>
      </div>
    </>
  );

  const content = (
    <div style={{ maxWidth: 400, padding: "8px 0" }}>
      {!mutation.isPending && (
        <>
          {success}
          {failure}
        </>
      )}
    </div>
  );

  return (
    <Popover
      open={open}
      content={content}
      trigger="click"
      title={
        <>
          {mutation.data && <Text type="success">Ответ AI:</Text>}
          {mutation.error && (
            <Text type="danger">Произошла ошибка при запросе к AI</Text>
          )}
        </>
      }
    >
      <Button
        variant="filled"
        color="orange"
        loading={mutation.isPending}
        onClick={onClick}
        icon={used ? <ReloadOutlined /> : <BulbOutlined />}
      >
        {mutation.isPending
          ? "Выполняется запрос"
          : used
            ? "Повторить запрос"
            : description === undefined || description == ""
              ? "Придумать описание"
              : "Улучшить описание"}
      </Button>
    </Popover>
  );
}
