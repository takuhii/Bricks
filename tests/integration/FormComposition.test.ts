import { mount } from '@vue/test-utils';
import WButton from '../../packages/core/src/components/WButton/WButton.vue';
import WCheckbox from '../../packages/core/src/components/WCheckbox/WCheckbox.vue';
import WForm from '../../packages/core/src/components/WForm/WForm.vue';
import WFormActions from '../../packages/core/src/components/WFormActions/WFormActions.vue';
import WFormFieldGroup from '../../packages/core/src/components/WFormFieldGroup/WFormFieldGroup.vue';
import WInput from '../../packages/core/src/components/WInput/WInput.vue';
import WTextarea from '../../packages/core/src/components/WTextarea/WTextarea.vue';

describe('Form composition integration', () => {
  it('renders a complete form with inputs, textarea, checkbox, and actions', () => {
    const wrapper = mount(WForm, {
      slots: {
        default: {
          components: { WInput, WTextarea, WCheckbox, WFormActions, WButton },
          template: `
            <WInput label="Name" />
            <WInput label="Email" type="email" />
            <WTextarea label="Message" />
            <WCheckbox label="I agree" />
            <WFormActions>
              <WButton type="submit" variant="primary">Submit</WButton>
              <WButton type="reset" variant="secondary">Reset</WButton>
            </WFormActions>
          `,
        },
      },
    });

    expect(wrapper.find('form').exists()).toBe(true);
    expect(wrapper.findAllComponents(WInput)).toHaveLength(2);
    expect(wrapper.findComponent(WTextarea).exists()).toBe(true);
    expect(wrapper.findComponent(WCheckbox).exists()).toBe(true);
    expect(wrapper.findAllComponents(WButton)).toHaveLength(2);
  });

  it('emits submit event from the form', async () => {
    const wrapper = mount(WForm, {
      slots: {
        default: {
          components: { WButton },
          template: '<WButton type="submit">Go</WButton>',
        },
      },
    });

    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('submit')).toBeTruthy();
  });

  it('emits reset event from the form', async () => {
    const wrapper = mount(WForm, {
      slots: {
        default: {
          components: { WButton },
          template: '<WButton type="reset">Reset</WButton>',
        },
      },
    });

    await wrapper.find('form').trigger('reset');
    expect(wrapper.emitted('reset')).toBeTruthy();
  });

  it('applies spacing variant to the form', () => {
    const wrapper = mount(WForm, {
      props: { spacing: 'compact' },
      slots: {
        default: {
          components: { WInput },
          template: '<WInput label="Name" />',
        },
      },
    });

    expect(wrapper.find('form').classes()).toContain('form--compact');
  });

  it('applies disabled class to the form', () => {
    const wrapper = mount(WForm, {
      props: { disabled: true },
      slots: {
        default: {
          components: { WInput },
          template: '<WInput label="Name" />',
        },
      },
    });

    expect(wrapper.find('form').classes()).toContain('form--disabled');
  });

  it('groups fields with WFormFieldGroup', () => {
    const wrapper = mount(WForm, {
      slots: {
        default: {
          components: { WFormFieldGroup, WInput },
          template: `
            <WFormFieldGroup>
              <WInput label="First" />
              <WInput label="Last" />
            </WFormFieldGroup>
          `,
        },
      },
    });

    expect(wrapper.find('.form-field-group').exists()).toBe(true);
    expect(wrapper.findAllComponents(WInput)).toHaveLength(2);
  });

  it('aligns actions with WFormActions', () => {
    const wrapper = mount(WForm, {
      slots: {
        default: {
          components: { WFormActions, WButton },
          template: `
            <WFormActions alignment="space-between">
              <WButton variant="secondary">Back</WButton>
              <WButton variant="primary">Next</WButton>
            </WFormActions>
          `,
        },
      },
    });

    expect(wrapper.find('.form-actions').classes()).toContain(
      'form-actions--space-between'
    );
  });

  it('v-model works on WInput inside WForm', async () => {
    const wrapper = mount({
      components: { WForm, WInput },
      template: `
        <WForm>
          <WInput v-model="name" label="Name" />
        </WForm>
      `,
      data: () => ({ name: '' }),
    });

    const input = wrapper.find('input');
    await input.setValue('Alice');
    expect(wrapper.vm.name).toBe('Alice');
  });

  it('v-model works on WCheckbox inside WForm', async () => {
    const wrapper = mount({
      components: { WForm, WCheckbox },
      template: `
        <WForm>
          <WCheckbox v-model="agreed" label="I agree" />
        </WForm>
      `,
      data: () => ({ agreed: false }),
    });

    await wrapper.find('input[type="checkbox"]').setValue(true);
    expect(wrapper.vm.agreed).toBe(true);
  });
});
