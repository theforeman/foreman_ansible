# frozen_string_literal: true

require 'test_plugin_helper'

class HostgroupsControllerExtensionsTest < ActionController::TestCase
  tests ::HostgroupsController

  test 'persists a search for the selected group and its descendants' do
    load File.join(ForemanAnsible::Engine.root,
                   '/db/seeds.d/75_job_templates.rb')
    ::JobInvocationComposer.any_instance.expects(:trigger).returns(true)
    parent = FactoryBot.create(:hostgroup)
    child = FactoryBot.create(:hostgroup, :parent => parent)
    FactoryBot.create(:host, :hostgroup => child)
    FactoryBot.create(:host, :with_hostgroup)
    previous_id = JobInvocation.maximum(:id) || 0

    as_admin do
      assert_difference('JobInvocation.count') do
        get :play_roles,
            :params => { :id => parent.id },
            :session => set_session_user
      end

      invocation = JobInvocation.where(JobInvocation.arel_table[:id].gt(previous_id)).sole
      assert_redirected_to job_invocation_path(invocation)
      search = invocation.targeting.search_query
      match = /\Ahostgroup_id \^ \((\d+(?:,\d+)*)\)\z/.match(search)
      assert match, "Unexpected targeting search: #{search.inspect}"
      assert_equal [parent.id, child.id].sort, match[1].split(',').map(&:to_i).sort
    end
  end
end
