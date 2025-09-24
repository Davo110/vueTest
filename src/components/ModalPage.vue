<template>
    <div>
      <a-button type="primary" @click="showModal">Open Modal</a-button>
      <a-modal ref="modalRef" v-model:open="open" :wrap-style="{ overflow: 'hidden' }" @ok="hendleOk">
        <a-form ref="formRef" :model="formState" name="dynamic_rule" v-bind="formItemLayout">
            <a-form-item
            label="Domain"
            name="domain"
            :rules="[{ required: true, message: 'Please input your username!' }]"
            >
                <a-input v-model:value="formState.domain" />
            </a-form-item>
            <a-form-item
            label="User"
            name="user"
            >
                <a-input v-model:value="formState.user" />
            </a-form-item>
            <a-form-item
            label="Comment"
            name="comment"
            >
                <a-input v-model:value="formState.comment" />
            </a-form-item>
            <a-form-item v-bind="formTailLayout">
            </a-form-item>
        </a-form>
        <template #title>
          <div ref="modalTitleRef" style="width: 100%; cursor: move">Draggable Modal</div>
        </template>
      </a-modal>
    </div>
</template>
<script lang="ts" setup>
import { reactive, ref, computed, watchEffect } from 'vue';
import type { FormInstance } from 'ant-design-vue';

const emit = defineEmits(['onClickButton']);

interface FormState {
  domain: string;
  user: string;
  comment: string;
}
const formRef = ref<FormInstance>();
const formState = reactive<FormState>({
  domain: '',
  user: '',
  comment: '',
});
const hendleOk = async () => {
  try {
    const values = await formRef.value.validateFields();
    emit('onClickButton', values);
    addedData.push(values)
    open.value = false;
  } catch (errorInfo) {
    console.log('Failed:', errorInfo);
  }
};
const formItemLayout = {
  labelCol: { span: 4 },
  wrapperCol: { span: 8 },
};
const formTailLayout = {
  labelCol: { span: 4 },
  wrapperCol: { span: 8, offset: 4 },
};

  const open = ref<boolean>(false);
  const showModal = () => {
    open.value = true;
  };
  const addedData =[]
</script>
  
  