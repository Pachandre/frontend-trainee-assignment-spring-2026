import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Modal, Select, Form, Input, InputNumber, Divider, App } from "antd";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  AUTO_PARAMS,
  ELECTRONICS_PARAMS,
  ELECTRONICS_TYPES,
  REALESTATE_PARAMS,
  REALESTATE_TYPES,
  updateAd,
  type AdUpdatePayload,
  type AutoItemParams,
  type Category,
  type ElectronicsItemParams,
  type RealEstateItemParams,
} from "@/entities/ad";
import { CATEGORIES, CATEGORY_LABELS } from "@/entities/ad";
import { useAd } from "@/features/ad-details";
import {
  AdAIDescriptionButton,
  AdAIPriceButton,
  AdParams,
} from "@/features/ad-edit";

const { TextArea } = Input;

export default function AdEdit() {
  const { data: ad, isLoading, isError } = useAd();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [form] = Form.useForm<AdUpdatePayload>();
  const values = Form.useWatch([], form);

  const { notification } = App.useApp();
  const [submittable, setSubmittable] = useState(false);

  useEffect(() => {
    const category: Category = form.getFieldValue(["category"]);
    const currentType = form.getFieldValue(["params", "type"]);
    if (!currentType) return;
    if (category === "electronics" && !ELECTRONICS_TYPES.includes(currentType))
      form.setFieldValue(["params", "type"], undefined);
    else if (
      category === "real_estate" &&
      !REALESTATE_TYPES.includes(currentType)
    )
      form.setFieldValue(["params", "type"], undefined);
  }, [values, form]);

  useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => setSubmittable(true))
      .catch(() => setSubmittable(false));
  }, [values, form]);

  const updateWarnings = useCallback(
    (allValues: Partial<AdUpdatePayload>) => {
      const category = allValues.category;
      const params = allValues.params;

      const fieldsToUpdate: Parameters<typeof form.setFields>[0] = [];

      const setWarning = (
        key:
          | (typeof AUTO_PARAMS)[number]
          | (typeof ELECTRONICS_PARAMS)[number]
          | (typeof REALESTATE_PARAMS)[number],
        hasWarning: boolean,
      ) => {
        fieldsToUpdate.push({
          name: ["params", key],
          warnings: hasWarning ? [""] : [],
        });
      };

      switch (category) {
        case "auto":
          AUTO_PARAMS.forEach((key) => {
            const value = (params as AutoItemParams)[key];
            const hasWarning =
              value === undefined || value === null || value === "";
            setWarning(key, hasWarning);
          });
          break;
        case "real_estate":
          REALESTATE_PARAMS.forEach((key) => {
            const value = (params as RealEstateItemParams)[key];
            const hasWarning =
              value === undefined || value === null || value === "";
            setWarning(key, hasWarning);
          });
          break;
        case "electronics":
          ELECTRONICS_PARAMS.forEach((key) => {
            const value = (params as ElectronicsItemParams)[key];
            const hasWarning =
              value === undefined || value === null || value === "";
            setWarning(key, hasWarning);
          });
          break;
      }

      if (fieldsToUpdate.length) {
        form.setFields(fieldsToUpdate);
      }
    },
    [form],
  );

  useEffect(() => {
    (async () => {
      if (ad) {
        const curValues = form.getFieldsValue();
        updateWarnings(curValues);
      }
    })();
  }, [ad, form, updateWarnings]);

  const mutation = useMutation(
    {
      mutationFn: (payload: AdUpdatePayload) => {
        if (!ad) return Promise.reject();
        return updateAd(ad.id.toString(), payload);
      },
      onSuccess: (ad) => {
        queryClient.setQueryData(["ad", ad.id.toString()], ad);
        notification.success({
          title: "Изменения сохранены",
        });
        navigate(-1);
      },
      onError: (error) => {
        notification.error({
          title: "Ошибка сохранения",
          description: error.message,
        });
      },
    },
    queryClient,
  );

  if (isError || !ad || isLoading) return <></>;

  const handleSave = async () => {
    const formValues = await form.validateFields();
    mutation.mutate({
      ...formValues,
    });
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const onValuesChange = (
    _: Partial<AdUpdatePayload>,
    allValues: AdUpdatePayload,
  ) => updateWarnings(allValues);

  return (
    <Modal
      open
      closable={false}
      onCancel={handleCancel}
      onOk={handleSave}
      okButtonProps={{ disabled: !submittable }}
      okText="Сохранить"
      cancelText="Отменить"
      confirmLoading={mutation.isPending}
      width={800}
      title="Редактирование объявления"
    >
      <Form<AdUpdatePayload>
        layout="vertical"
        disabled={mutation.isPending}
        form={form}
        initialValues={ad}
        onValuesChange={onValuesChange}
      >
        <Form.Item<AdUpdatePayload> label="Категория" name="category">
          <Select
            options={CATEGORIES.map((cat) => ({
              value: cat,
              label: CATEGORY_LABELS[cat],
            }))}
          />
        </Form.Item>
        <Form.Item<AdUpdatePayload>
          name="title"
          label="Название"
          rules={[{ required: true, message: "Введите название" }]}
        >
          <Input allowClear />
        </Form.Item>
        <Form.Item<AdUpdatePayload>
          label="Цена"
          rules={[{ required: true, message: "Установите цену" }]}
          required
        >
          <div style={{ display: "flex", gap: "24px" }}>
            <Form.Item noStyle name="price">
              <InputNumber style={{ flexGrow: 1 }} suffix="₽" />
            </Form.Item>
            <AdAIPriceButton form={form} />
          </div>
        </Form.Item>
        <Divider />
        <Form.Item<AdUpdatePayload>>
          <AdParams category={form.getFieldValue("category")} />
        </Form.Item>
        <Divider />
        <div>
          <Form.Item<AdUpdatePayload>
            name="description"
            label="Описание"
            validateStatus={
              values?.description === undefined || values?.description === ""
                ? "warning"
                : ""
            }
          >
            <TextArea maxLength={1000} showCount rows={5} />
          </Form.Item>
          <AdAIDescriptionButton form={form} />
        </div>
      </Form>
    </Modal>
  );
}
